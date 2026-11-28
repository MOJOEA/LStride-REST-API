
import { Request, Response } from "express";
import { likePost, unlikePost } from "../services/like.service";

// ฟังก์ชัน: กด Like Post
export const likePostController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { postId } = req.params;
    await likePost(userId, postId as string);

    return res.status(201).json({ message: "Post liked successfully" });
  } catch (error) {
    return handleLikeError(res, error, "like");
  }
};

// ฟังก์ชัน: ยกเลิก Like Post
export const unlikePostController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { postId } = req.params;
    await unlikePost(userId, postId as string);

    return res.status(200).json({ message: "Post unliked successfully" });
  } catch (error) {
    return handleLikeError(res, error, "unlike");
  }
};

//----------------------------------------------------------------------------------------------
// ฟังก์ชัน: จัดการ Error ของ Like
const handleLikeError = (res: Response, error: unknown, action: "like" | "unlike") => {
  if (error instanceof Error) {
    if (error.message === "POST_NOT_FOUND") return res.status(404).json({ message: "Post not found" });
    if (error.message === "ALREADY_LIKED") return res.status(409).json({ message: "Post already liked" });
    if (error.message === "LIKE_NOT_FOUND") return res.status(404).json({ message: "Like not found" });
  }

  console.error(`Error in ${action}PostController:`, error);
  return res.status(500).json({ message: "Internal server error" });
};