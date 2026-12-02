
import { Request, Response } from "express";
import { createComment, getCommentsByPost, updateComment, deleteComment } from "../services/comment.service";
import { handleCommentError } from "../Error/comment.error";
// ฟังก์ชัน: ตรวจสอบ Content
const validateContent = (content: unknown) => typeof content === "string" && content.length > 0;

// ฟังก์ชัน: สร้าง Comment
export const createCommentController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { postId } = req.params;
    const { content } = req.body;

    if (!validateContent(content)) return res.status(400).json({ message: "Content is required" });

    const comment = await createComment(userId, postId as string, content);
    return res.status(201).json({ data: comment });
  } catch (error) {
    return handleCommentError(res, error);
  }
};

// ฟังก์ชัน: ดึง Comments ของ Post
export const getCommentsController = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    const comments = await getCommentsByPost(postId as string);

    return res.status(200).json({ data: comments });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// ฟังก์ชัน: แก้ไข Comment
export const updateCommentController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { commentId } = req.params;
    const { content } = req.body;

    if (!validateContent(content)) return res.status(400).json({ message: "Content is required" });

    await updateComment(userId, commentId as string, content);
    return res.status(200).json({ message: "Comment updated successfully" });
  } catch (error) {
    return handleCommentError(res, error, "edit");
  }
};

// ฟังก์ชัน: ลบ Comment
export const deleteCommentController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { commentId } = req.params;
    await deleteComment(userId, commentId as string);

    return res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    return handleCommentError(res, error, "delete");
  }
};
