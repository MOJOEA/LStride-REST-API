import { Response } from 'express';

export const handleLikeError = (res: Response, error: unknown, action: "like" | "unlike") => {
  if (error instanceof Error) {
    if (error.message === "POST_NOT_FOUND") return res.status(404).json({ message: "Post not found" });
    if (error.message === "ALREADY_LIKED") return res.status(409).json({ message: "Post already liked" });
    if (error.message === "LIKE_NOT_FOUND") return res.status(404).json({ message: "Like not found" });
  }

  console.error(`Error in ${action}PostController:`, error);
  return res.status(500).json({ message: "Internal server error" });
};