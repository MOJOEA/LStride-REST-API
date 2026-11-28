import { Request, Response } from "express";

// ฟังก์ชัน: จัดการ Error ของ Comment
export const handleCommentError = (res: Response, error: unknown, action?: string) => {
  if (error instanceof Error) {
    if (error.message === "POST_NOT_FOUND") return res.status(404).json({ message: "Post not found" });
    if (error.message === "COMMENT_NOT_FOUND") return res.status(404).json({ message: "Comment not found" });
    if (error.message === "FORBIDDEN" && action) return res.status(403).json({ message: `You can only ${action} your own comment` });
  }

  return res.status(500).json({ message: "Internal server error" });
};