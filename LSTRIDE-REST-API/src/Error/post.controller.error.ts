import { Response } from 'express';

export const parseExistingImages = (value: unknown): string[] | undefined => {
  if (value === undefined) return undefined;

  const images = typeof value === "string" ? JSON.parse(value) : value;

  if (!Array.isArray(images) || !images.every((image) => typeof image === "string")) {
    throw new Error("INVALID_IMAGES");
  }

  return images;
};

export const handlePostError = (
  res: Response,
  error: unknown,
  action: "create" | "update" | "delete" | "get" | "getPosts" | "getByUser"
) => {
  if (error instanceof Error) {
    if (error.message === "POST_NOT_FOUND") return res.status(404).json({ message: "Post not found" });
    if (error.message === "FORBIDDEN" && action === "update") return res.status(403).json({ message: "You can only edit your own post" });
    if (error.message === "FORBIDDEN" && action === "delete") return res.status(403).json({ message: "You do not have permission to delete this post" });
    if (error.message === "USER_NOT_FOUND" && action === "getByUser") return res.status(404).json({ message: "User not found" });
  }

  console.error(`Error in ${action}:`, error);
  const message = action === "create"
    ? "Failed to create post"
    : action === "update"
      ? "Failed to update post"
      : action === "delete"
        ? "Failed to delete post"
      : action === "getPosts"
        ? "Failed to get posts"
        : action === "getByUser"
          ? "Internal server error"
          : "Failed to get post";

  return res.status(500).json({ message });
};
