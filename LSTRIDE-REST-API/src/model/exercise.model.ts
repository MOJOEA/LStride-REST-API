// SelectModel
export const exerciseSummarySelect = {
  id: true,
  name: true,
  primaryMuscles: true,
  level: true,
  category: true,
  images: true,
} as const;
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
};
// RequiredModel
export type RequiredExerciseFields = Pick<
  CreateExerciseData,
  "name" | "level" | "primaryMuscles" | "secondaryMuscles" | "instructions" | "category" | "images"
>;