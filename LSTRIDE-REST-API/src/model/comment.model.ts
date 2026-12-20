import { Prisma } from "@prisma/client";

// SelectModel
export const commentUserSelect = { id: true, name: true, profileImage: true } as const;

export const commentListSelect = {
  id: true,
  userId: true,
  postId: true,
  content: true,
  createdAt: true,
  updatedAt: true,
  user: { select: commentUserSelect },
} satisfies Prisma.CommentSelect;
