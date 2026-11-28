import { Response } from 'express';

export const handleControllerError = (res: Response, error: unknown, defaultMessage: string) => {
  console.error(error);

  const errorMessage = error instanceof Error ? error.message : "";
  const isNotFound = errorMessage.includes("not found") || errorMessage.includes("Not Found");
  if (isNotFound) { return res.status(404).json({ message: errorMessage });}

  return res.status(500).json({ message: defaultMessage });
};