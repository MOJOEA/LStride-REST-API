import { Response } from 'express';

export const handleUserError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "INVALID_PASSWORD") {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({ message: "User not found" });
    }
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({
    message: action === "updateProfileController"
      ? "Failed to update profile"
      : "Internal server error"
  });
};