import { Prisma } from "@prisma/client";

// SelectModel
export const commentUserSelect = { id: true, name: true, profileImage: true } as const;
export const commentWithUserInclude = {
  user: { select: commentUserSelect },
} satisfies Prisma.CommentInclude;
// datatypeModel
export type CreateCommentData = { userId: string; postId: string; content: string };
export type UpdateCommentData = { content: string };
// RequiredModel
export type RequiredCommentFields = { userId: string; postId: string; content: string };
