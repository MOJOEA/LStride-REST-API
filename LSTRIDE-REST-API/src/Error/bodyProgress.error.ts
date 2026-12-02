import { Response } from "express";

export const handleBodyProgressError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "INVALID_DATE") return res.status(400).json({ message: "Invalid month format. Use YYYY-MM" });
    if (error.message === "BODY_PROGRESS_NOT_FOUND") return res.status(404).json({ message: "Body progress not found" });
    if (error.message === "INVALID_RECORDED_AT") return res.status(400).json({ message: "Recorded date must be within the specified month" });
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};
