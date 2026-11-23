import { Prisma } from "@prisma/client";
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
  _count: {
    select: { details: true },
  },
  details: {
    take: 1,
    orderBy: { id: "asc" },
    select: {
      exercise: {
        select: { images: true },
      },
    },
  },
} satisfies Prisma.WorkoutTemplateSelect;

// ฟังก์ชัน: จัดรูปแบบข้อมูล Template ที่บันทึกไว้
const formatSavedTemplate = (savedTemplate: any) => {
  const { id: sid, templateId, template } = savedTemplate;

  return {
    sid,
    id: templateId,
    name: template.name,
    description: template.description,
    visibility: template.visibility,
    createdAt: template.createdAt,
    updatedAt: template.updatedAt,
    creator: template.creator,
    exerciseCount: template._count.details,
    firstExerciseImage: template.details[0]?.exercise.images?.[0] ?? null,
  };
};

// ฟังก์ชัน: ดึง Templates ที่ผู้ใช้บันทึกไว้
export const getSavedTemplates = async (
  userId: string,
  limit: number,
  start: number
) => {
  const savedTemplates = await prisma.savedTemplate.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
    select: {
      id: true,
      templateId: true,
      template: { select: templateSelect },
    },
  });

  return savedTemplates.map(formatSavedTemplate);
};

// ฟังก์ชัน: บันทึก Template
export const saveTemplate = async (userId: string, templateId: string) => {
  const template = await prisma.workoutTemplate.findUnique({
    where: { id: templateId },
    select: { id: true },
  });

  if (!template) throw new Error("TEMPLATE_NOT_FOUND");

  const existing = await prisma.savedTemplate.findUnique({
    where: {
      userId_templateId: { userId, templateId },
    },
  });

  if (existing) throw new Error("TEMPLATE_ALREADY_SAVED");

  return prisma.savedTemplate.create({
    data: { userId, templateId },
  });
};

// ฟังก์ชัน: ยกเลิกการบันทึก Template
export const unsaveTemplate = async (
  userId: string,
  savedTemplateId: string
) => {
  const savedTemplate = await prisma.savedTemplate.findFirst({
    where: { id: savedTemplateId, userId },
    select: { id: true },
  });

  if (!savedTemplate) throw new Error("SAVED_TEMPLATE_NOT_FOUND");

  return prisma.savedTemplate.delete({
    where: { id: savedTemplateId },
  });
};