import { Prisma } from "@prisma/client";

// SelectModel
export const commentUserSelect = { id: true, name: true, profileImage: true } as const;
export const commentWithUserInclude = {
  user: { select: commentUserSelect },
} satisfies Prisma.CommentInclude;
