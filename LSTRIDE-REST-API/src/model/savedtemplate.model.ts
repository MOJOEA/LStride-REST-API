import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const savedWorkoutTemplateSelect = {
  id: true, name: true, description: true, visibility: true, createdAt: true, updatedAt: true,
  creator: { select: userSummarySelect },
  _count: { select: { details: true } },
  details: { take: 1, orderBy: { id: "asc" }, select: { exercise: { select: { images: true } } } },
} satisfies Prisma.WorkoutTemplateSelect;
export const savedTemplateListSelect = {
  id: true,
  templateId: true,
  template: { select: savedWorkoutTemplateSelect },
} satisfies Prisma.SavedTemplateSelect;
export const savedTemplateIdSelect = { id: true } satisfies Prisma.SavedTemplateSelect;

// datatypeModel
export type SavedTemplateArgs = [userId: string, templateId: string];

// RequiredModel
export type RequiredSaveTemplateFields = { userId: string; templateId: string };

