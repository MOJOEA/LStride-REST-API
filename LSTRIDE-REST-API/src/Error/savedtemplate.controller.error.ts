import { Response } from 'express';

export const handleSavedTemplateError = ( res: Response, error: unknown, action: string ) => {
  if (error instanceof Error) {
    if (error.message === "TEMPLATE_NOT_FOUND") { return res.status(404).json({ message: "Template not found" });}
    if (error.message === "TEMPLATE_ALREADY_SAVED") { return res.status(409).json({ message: "Template already saved" });}
    if (error.message === "SAVED_TEMPLATE_NOT_FOUND") { return res.status(404).json({ message: "Saved template not found" });}
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};