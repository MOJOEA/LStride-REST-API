import { prisma } from "../lib/prisma";
import { formatSavedTemplate, savedTemplateListSelect, savedTemplateIdSelect, workoutTemplateIdSelect } from "../model/savedtemplate.model";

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
    select: workoutTemplateIdSelect,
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
export const unsaveTemplate = async ( userId: string, templateId: string) => {
  const savedTemplate = await prisma.savedTemplate.findFirst({
    where: { templateId: templateId, userId },
    select: savedTemplateIdSelect,
  });
  if (!savedTemplate) throw new Error("SAVED_TEMPLATE_NOT_FOUND");

  return prisma.savedTemplate.delete({
  where: { id: savedTemplate.id }
});
};
