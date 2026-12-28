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
export const workoutTemplateDetailSelect = {
  id: true,
  templateId: true,
  exerciseId: true,
  sets: true,
  reps: true,
  weight: true,
  exercise: {
    select: {
      name: true,
      level: true,
      instructions: true,
      images: true,
    },
  },
} satisfies Prisma.WorkoutTemplateDetailSelect;

// datatypeModel
export type CreateWorkoutTemplateDetailData = {
  exerciseId: string;
  sets: number;
  reps: number;
  weight?: number;
};
export type UpdateWorkoutTemplateDetailData = {
  sets?: number;
  reps?: number;
  weight?: number | null;
};

