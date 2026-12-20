import { Prisma } from "@prisma/client";

// SelectModel
export const exerciseSummarySelect = {
  id: true,
  name: true,
  primaryMuscles: true,
  level: true,
  category: true,
  images: true,
} as const;

export const exerciseDetailSelect = {
  id: true,
  name: true,
  force: true,
  level: true,
  mechanic: true,
  equipment: true,
  primaryMuscles: true,
  secondaryMuscles: true,
  instructions: true,
  category: true,
  images: true,
} satisfies Prisma.ExerciseSelect;

// datatypeModel
export type ExerciseQuery = {
  name?: string;
  equipment?: string;
  level?: string;
  category?: string;
  muscle?: string;
  limit?: number;
};
export type CreateExerciseData = {
  name: string;
  force?: string | null;
  level: string;
  mechanic?: string | null;
  equipment?: string | null;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  category: string;
  images: string[];
};
export type UpdateExerciseData = {
  name?: string;
  force?: string | null;
  level?: string;
  mechanic?: string | null;
  equipment?: string | null;
  primaryMuscles?: string[];
  secondaryMuscles?: string[];
  instructions?: string[];
  category?: string;
  images?: string[];
  existingImages?: string[];
};
