import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const postInclude = {
  creator: { select: userSummarySelect },
  _count: { select: { likes: true } },
} satisfies Prisma.PostInclude;

export const postsByUserInclude = {
  ...postInclude,
  _count: { select: { likes: true, comments: true } },
} satisfies Prisma.PostInclude;
export const postCreatorIdSelect = { id: true } satisfies Prisma.UserSelect;

// datatypeModel
export type CreatePostData = RequiredPostFields & {
  title?: string;
  clubId?: string;
  workoutTemplateId?: string;
};
export type UpdatePostData = {
  title?: string;
  content?: string;
  existingImages?: string[];
  newImages: string[];
  clubId?: string;
  workoutTemplateId?: string;
};

// RequiredModel
export type RequiredPostFields = { creatorId: string; content: string; images: string[] };

