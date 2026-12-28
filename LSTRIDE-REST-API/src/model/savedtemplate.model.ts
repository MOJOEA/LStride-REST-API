import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const savedWorkoutTemplateSelect = {
  id: true, 
  name: true, 
  description: true, 
  visibility: true, 
  createdAt: true, 
  updatedAt: true,
  creator: { select: 
    userSummarySelect 
  },
  _count: { select: { 
    details: true 
  } },
  details: { 
    take: 1, 
    orderBy: { id: "asc" }, select: { 
      exercise: { select: { 
        images: true 
  }}}},
} satisfies Prisma.WorkoutTemplateSelect;

export const savedTemplateListSelect = {
  id: true,
  templateId: true,
  template: { select: savedWorkoutTemplateSelect },
} satisfies Prisma.SavedTemplateSelect;
export const savedTemplateIdSelect = { id: true } satisfies Prisma.SavedTemplateSelect;
export const workoutTemplateIdSelect = { id: true } satisfies Prisma.WorkoutTemplateSelect;

// ฟังก์ชัน: จัดรูปแบบข้อมูล Template ที่บันทึกไว้
export const formatSavedTemplate = (savedTemplate: any) => {
  const { templateId, template } = savedTemplate;

  return {
    id: templateId,
    name: template.name,
    description: template.description,
    visibility: template.visibility,
    createdAt: template.createdAt,
    updatedAt: template.updatedAt,
    creator: template.creator,
    exerciseCount: template._count.details,
  };
};
