import { Response } from 'express';

export const handleReportError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "POST_NOT_FOUND") {
      return res.status(404).json({ message: "Post not found" });
    }
    if (error.message === "REPORT_NOT_FOUND") {
      return res.status(404).json({ message: "Report not found" });
    }
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};