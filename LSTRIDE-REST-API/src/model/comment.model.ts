import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel

export const commentListSelect = {
  id: true,
  userId: true,
  postId: true,
  content: true,
  createdAt: true,
  updatedAt: true,
  user: { select: userSummarySelect },
} satisfies Prisma.CommentSelect;
