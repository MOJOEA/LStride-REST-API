
import { Request, Response } from "express";
import { handleLikeError } from "../Error/like.controller.error";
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
