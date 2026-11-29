import { prisma } from "../lib/prisma";
import { commentWithUserInclude } from "../model/comment.model";

// ฟังก์ชัน: สร้างความคิดเห็น
export const createComment = async (userId: string, postId: string, content: string) => {
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) throw new Error("POST_NOT_FOUND");
  return prisma.comment.create({ data: { userId, postId, content } });
};

// ฟังก์ชัน: ดึงความคิดเห็นของโพสต์
export const getCommentsByPost = async (postId: string) => {
  return prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: "asc" },
    include: commentWithUserInclude,
  });
};

// ฟังก์ชัน: แก้ไขความคิดเห็น
export const updateComment = async (userId: string, commentId: string, content: string) => {
  const comment = await prisma.comment.findUnique({ where: { id: commentId } });
  if (!comment) throw new Error("COMMENT_NOT_FOUND");
  if (comment.userId !== userId) throw new Error("FORBIDDEN");

  return prisma.comment.update({ where: { id: commentId }, data: { content } });
};

// ฟังก์ชัน: ลบความคิดเห็น
export const deleteComment = async (userId: string, commentId: string) => {
  const comment = await prisma.comment.findUnique({ where: { id: commentId } });
  if (!comment) throw new Error("COMMENT_NOT_FOUND");
  if (comment.userId !== userId) throw new Error("FORBIDDEN");

  return prisma.comment.delete({ where: { id: commentId } });
};
