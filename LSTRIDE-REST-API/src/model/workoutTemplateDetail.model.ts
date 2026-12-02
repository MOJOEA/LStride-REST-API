import { Prisma } from "@prisma/client";

// SelectModel
export const workoutExerciseSelect = {
  id: true,
  name: true,
  level: true,
  category: true,
  primaryMuscles: true,
  images: true,
} satisfies Prisma.ExerciseSelect;

export const workoutTemplateDetailInclude = {
  exercise: { select: workoutExerciseSelect },
} satisfies Prisma.WorkoutTemplateDetailInclude;

// datatypeModel
export type CreateWorkoutTemplateDetailData = RequiredWorkoutTemplateDetailFields & {
  weight?: number;
};
export type UpdateWorkoutTemplateDetailData = {
  sets?: number;
  reps?: number;
  weight?: number | null;
};

// RequiredModel
export type RequiredWorkoutTemplateDetailFields = {
  exerciseId: string;
  sets: number;
  reps: number;
};

