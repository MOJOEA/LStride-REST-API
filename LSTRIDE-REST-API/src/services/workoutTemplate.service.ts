
import { Visibility, Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

const creatorSelect = {
  id: true,
  name: true,
  email: true,
  profileImage: true,
} satisfies Prisma.UserSelect;

const templateSelect = {
  id: true,
  name: true,
  description: true,
  visibility: true,
  createdAt: true,
  updatedAt: true,
  creator: { select: creatorSelect },
} satisfies Prisma.WorkoutTemplateSelect;

const exerciseSelect = {
  id: true,
  name: true,
  level: true,
  category: true,
  primaryMuscles: true,
  images: true,
} satisfies Prisma.ExerciseSelect;

const detailInclude = {
  exercise: { select: exerciseSelect },
} satisfies Prisma.WorkoutTemplateDetailInclude;

const templateGetSelect = {
  ...templateSelect,
  details: {
    select: { exercise: { select: { images: true } } },
    orderBy: { id: "asc" },
  },
};

// ฟังก์ชัน: เพิ่มข้อมูลสรุปของตารางฝึก
const addTemplateInfo = (template: any) => {
  const { details, ...data } = template;
  return {
    ...data,
    exerciseCount: details.length,
    firstExerciseImage: details[0]?.exercise.images[0] ?? null,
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
const getWorkoutTemplates = async (where: Prisma.WorkoutTemplateWhereInput, limit: number) => {
  const templates = await prisma.workoutTemplate.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: limit,
    // @ts-ignore
    select: templateGetSelect,
  });

  return templates.map(addTemplateInfo);
};

// ฟังก์ชัน: ดึงรายละเอียดตารางฝึก
export const getWorkoutTemplateById = async (templateId: string) => {
  const [template, exercise] = await Promise.all([
    prisma.workoutTemplate.findUnique({
      where: { id: templateId },
      select: templateSelect,
    }),
    prisma.workoutTemplateDetail.findMany({
      where: { templateId },
      orderBy: { id: "asc" },
      include: {
        exercise: {
          select: { name: true, images: true },
        },
      },
    }),
  ]);

  if (!template) throw new Error("Workout template not found");

  return {
    template: {
      ...template,
      exerciseCount: exercise.length,
      firstExerciseImage: exercise[0]?.exercise.images[0] ?? null,
    },
    exercise: exercise.map(({ exercise: data, ...detail }) => ({
      ...detail,
      exerciseName: data.name,
      images: data.images,
    })),
  };
};

export const createWorkoutTemplate = async (
  creatorId: string,
  data: {
    name: string;
    description?: string;
    visibility?: Visibility;
  }
) => {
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

export const updateWorkoutTemplate = async (
  id: string,
  creatorId: string,
  data: {
    name: string;
    description: string;
    visibility: Visibility;
  }
) => {
  await verifyTemplateOwner(id, creatorId);

  return prisma.workoutTemplate.update({
    where: { id },
    data: {
      ...(data.name.trim() && { name: data.name }),
      ...(data.description.trim() && { description: data.description }),
      ...(data.visibility && { visibility: data.visibility }),
    },
    select: templateSelect,
  });
};

export const deleteWorkoutTemplate = async (id: string, creatorId: string) => {
  await verifyTemplateOwner(id, creatorId);
  await prisma.workoutTemplate.delete({ where: { id } });

  return { message: "Workout template deleted successfully" };
};

export const getPublicWorkoutTemplates = async (userId: string, limit: number) => {
  const follows = await prisma.follow.findMany({
    where: { followerId: userId },
    select: { followingId: true },
  });

  const followingIds = follows.map((follow) => follow.followingId);

  return getWorkoutTemplates({
    creatorId: { not: userId },
    OR: [
      { visibility: Visibility.PUBLIC },
      {
        visibility: Visibility.FOLLOWERS_ONLY,
        creatorId: { in: followingIds },
      },
    ],
  }, limit);
};

export const getMyWorkoutTemplates = async (creatorId: string, limit: number) => {
  return getWorkoutTemplates({ creatorId }, limit);
};

export const getFollowingWorkoutTemplates = async (userId: string, limit: number) => {
  const follows = await prisma.follow.findMany({
    where: { followerId: userId },
    select: { followingId: true },
  });

  const followingIds = follows.map((follow) => follow.followingId);

  return getWorkoutTemplates({
    creatorId: { in: followingIds },
    visibility: Visibility.FOLLOWERS_ONLY,
  }, limit);
};
