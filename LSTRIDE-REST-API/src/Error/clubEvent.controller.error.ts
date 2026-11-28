import { Response } from 'express';

export const handleClubActivityError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "CLUB_NOT_FOUND") return res.status(404).json({ message: "Club not found" });
    if (error.message === "CLUB_ACTIVITY_NOT_FOUND") return res.status(404).json({ message: "Club activity not found" });
    if (error.message === "FORBIDDEN") return res.status(403).json({ message: "Forbidden" });
    if (error.message === "INVALID_SCHEDULED_AT") return res.status(400).json({ message: "Invalid scheduled date" });
    if (error.message === "INVALID_PAGINATION") return res.status(400).json({ message: "Invalid pagination parameters" });
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};