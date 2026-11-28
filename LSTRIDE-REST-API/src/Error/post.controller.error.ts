import { Response } from 'express';

export const handlePostError = (res: Response, error: unknown, action: "create" | "update" | "get") => {
  if (error instanceof Error) {
    if (error.message === "POST_NOT_FOUND") return res.status(404).json({ message: "Post not found" });
    if (error.message === "FORBIDDEN" && action === "update") return res.status(403).json({ message: "You can only edit your own post" });
  }

  console.error(error);
  return res.status(500).json({ message: action === "create" ? "Failed to create post" : action === "update" ? "Failed to update post" : "Failed to get post" });
};