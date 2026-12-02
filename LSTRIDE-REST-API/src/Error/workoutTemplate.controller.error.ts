import { Response } from 'express';

export const handleControllerError = (res: Response, error: unknown, defaultMessage: string) => {
  console.error(error);
  const errorMessage = error instanceof Error ? error.message : "";
  if (errorMessage === "TEMPLATE_NOT_FOUND") { return res.status(404).json({ message: "Workout template not found" });}
  if (errorMessage === "FORBIDDEN") { const message = defaultMessage.includes("get") ? "You do not have permission to view this template" : "You are not the creator of this template"; return res.status(403).json({ message });}

  return res.status(500).json({ message: defaultMessage });
};