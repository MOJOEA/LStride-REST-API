import { Response } from 'express';

export const handleClubError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "Club not found") return res.status(404).json({ message: "Club not found" });
    if (error.message === "Forbidden") return res.status(403).json({ message: `Only club owner can ${action} this club` });
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};