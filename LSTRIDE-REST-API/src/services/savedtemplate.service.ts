import { prisma } from "../lib/prisma";
import { savedTemplateIdSelect, savedTemplateListSelect } from "../model/savedtemplate.model";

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
export const getSavedTemplates = async ( userId: string, limit: number, start: number) => {
  const savedTemplates = await prisma.savedTemplate.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
    select: savedTemplateListSelect,
  });
  return savedTemplates.map(formatSavedTemplate);
};

// ฟังก์ชัน: บันทึก Template
export const saveTemplate = async (userId: string, templateId: string) => {
  const template = await prisma.workoutTemplate.findUnique({
    where: { id: templateId },
    select: savedTemplateIdSelect,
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
export const unsaveTemplate = async ( userId: string, savedTemplateId: string) => {
  const savedTemplate = await prisma.savedTemplate.findFirst({
    where: { id: savedTemplateId, userId },
    select: savedTemplateIdSelect,
  });
  if (!savedTemplate) throw new Error("SAVED_TEMPLATE_NOT_FOUND");

  return prisma.savedTemplate.delete({
    where: { id: savedTemplateId },
  });
};
