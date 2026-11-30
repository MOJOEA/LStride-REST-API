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
    select: { exercise: { select: { images: true } } },
    orderBy: { id: "asc" },
  },
} satisfies Prisma.WorkoutTemplateSelect;
export const followingIdsSelect = {
  followingId: true,
} satisfies Prisma.FollowSelect;

export const workoutTemplateExerciseInclude = {
  exercise: { select: { 
    name: true, 
    level: true,
    instructions: true,
    images: true } },
} satisfies Prisma.WorkoutTemplateDetailInclude;

// datatypeModel
export type CreateWorkoutTemplateData = RequiredWorkoutTemplateFields & {
  description?: string;
  visibility?: Visibility;
};
export type UpdateWorkoutTemplateData = {
  name: string;
  description: string;
  visibility: Visibility;
};

// RequiredModel
export type RequiredWorkoutTemplateFields = {
  name: string;
};

