import { Prisma, Visibility } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const workoutTemplateSelect = {
  id: true,
  name: true,
  description: true,
  visibility: true,
  createdAt: true,
  updatedAt: true,
  creator: { select: userSummarySelect },
} satisfies Prisma.WorkoutTemplateSelect;

export const workoutTemplateListSelect = {
  ...workoutTemplateSelect,
  details: {
    orderBy: { id: "asc" },
    select: {
      id: true,
      templateId: true,
      exerciseId: true,
      sets: true,
      reps: true,
      weight: true,
    },
  },
} satisfies Prisma.WorkoutTemplateSelect;

export const followingIdsSelect = {
  followingId: true,
} satisfies Prisma.FollowSelect;

// datatypeModel
export type CreateWorkoutTemplateData = {
  name: string;
  description?: string;
  visibility?: Visibility;
};
export type UpdateWorkoutTemplateData = {
  name: string;
  description: string;
  visibility: Visibility;
};

