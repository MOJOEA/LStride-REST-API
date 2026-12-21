
import { Visibility, Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";
import { followingIdsSelect, workoutTemplateListSelect, workoutTemplateSelect as templateSelect, type CreateWorkoutTemplateData, type UpdateWorkoutTemplateData } from "../model/workoutTemplate.model";
import { workoutTemplateDetailSelect } from "../model/workoutTemplateDetail.model";

// ฟังก์ชัน: เพิ่มข้อมูลสรุปของตารางฝึก
const addTemplateInfo = (template: any) => {
  const { details, ...data } = template;
  return {
    ...data,
    exerciseCount: details.length,
  };
};

// ฟังก์ชัน: ตรวจสอบเจ้าของตารางฝึก
const verifyTemplateOwner = async (id: string, creatorId: string) => {
  const template = await prisma.workoutTemplate.findUnique({ where: { id } });
  if (!template) throw new Error("TEMPLATE_NOT_FOUND");
  if (template.creatorId !== creatorId) throw new Error("FORBIDDEN");
  return template;
};

// ฟังก์ชัน: ดึงรายการตารางฝึก
const addSavedState = async <T extends { id: string; creator: { id: string } }>(userId: string, templates: T[]) => {
  const savableTemplates = templates.filter(({ creator }) => creator.id !== userId);
  const savedTemplates = savableTemplates.length
    ? await prisma.savedTemplate.findMany({
        where: { userId, templateId: { in: savableTemplates.map(({ id }) => id) } },
        select: { templateId: true },
      })
    : [];
  const savedIds = new Set(savedTemplates.map(({ templateId }) => templateId));

  return templates.map((template) => ({
    ...template,
    savethis: template.creator.id === userId ? null : savedIds.has(template.id),
  }));
};

const getWorkoutTemplates = async (userId: string, where: Prisma.WorkoutTemplateWhereInput, limit: number) => {
  const templates = await prisma.workoutTemplate.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: limit,
    // @ts-ignore
    select: workoutTemplateListSelect,
  });

  return addSavedState(userId, templates.map(addTemplateInfo));
};

// ฟังก์ชัน: ดึงรายละเอียดตารางฝึก
export const getWorkoutTemplateById = async (templateId: string, userId: string) => {
  const [template, exercise] = await Promise.all([
    prisma.workoutTemplate.findUnique({
      where: { id: templateId },
      select: templateSelect,
    }),
    prisma.workoutTemplateDetail.findMany({
      where: { templateId },
      orderBy: { id: "asc" },
      select: workoutTemplateDetailSelect
    }),
  ]);

  if (!template) throw new Error("Workout template not found");
  const savethis = template.creator.id === userId
    ? null
    : Boolean(await prisma.savedTemplate.findFirst({
        where: { userId, templateId },
        select: { id: true },
      }));

  return {
    template: {
      ...template,
      exerciseCount: exercise.length,
      savethis,
    },
    exercise: exercise.map(({ exercise: data, ...detail }) => ({
      ...detail, ...data,
    })),
  };
};

export const createWorkoutTemplate = async ( creatorId: string, data: CreateWorkoutTemplateData) => {
  return prisma.workoutTemplate.create({
    // @ts-ignore
    data: {
      creatorId,
      name: data.name,
      description: data.description,
      visibility: data.visibility ?? Visibility.PUBLIC,
    },
    select: templateSelect,
  });
};

export const updateWorkoutTemplate = async ( id: string, creatorId: string, data: UpdateWorkoutTemplateData) => {
  await verifyTemplateOwner(id, creatorId);

  return prisma.workoutTemplate.update({
    where: { id },
    data: omitNoUpdateValues(data),
    select: templateSelect,
  });
};

export const deleteWorkoutTemplate = async (id: string, creatorId: string) => {
  await verifyTemplateOwner(id, creatorId);
  await prisma.workoutTemplate.delete({ where: { id } });

  return { message: "Workout template deleted successfully" };
};

export const getWorkoutTemplatesForUser = async ( userId: string, limit: number, filter: "all" | "me" | "following", name?: string) => {
  const nameFilter = name ? { name: { contains: name, mode: "insensitive" as const } } : {};

  if (filter === "me") {
    return getWorkoutTemplates(userId, { ...nameFilter, creatorId: userId }, limit);
  }

  if (filter === "following") {
    const follows = await prisma.follow.findMany({
      where: { followerId: userId },
      select: followingIdsSelect,
    });
    const followingIds = follows.map((follow) => follow.followingId);

    return getWorkoutTemplates(userId, {
      ...nameFilter,
      creatorId: { in: followingIds },
      visibility: { not: Visibility.PRIVATE },
    }, limit);
  }

  return getWorkoutTemplates(userId, {
    ...nameFilter,
    visibility: { not: Visibility.PRIVATE },
  }, limit);
};
