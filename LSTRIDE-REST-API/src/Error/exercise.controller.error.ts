import { Response } from 'express';

export const handleExerciseError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "EXERCISE_NOT_FOUND") {
      return res.status(404).json({ message: "Exercise not found" });
    }
    if (error.message === "EXERCISE_IN_USE") {
      return res.status(409).json({ message: "Exercise is being used in workout templates" });
    }
    if (error.message === "INVALID_EXERCISE_IMAGES") {
      return res.status(400).json({ message: "Invalid existing images" });
    }
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};
