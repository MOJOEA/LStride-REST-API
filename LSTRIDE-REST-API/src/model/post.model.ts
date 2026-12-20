import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";
import { workoutTemplateSelect } from "./workoutTemplate.model";

// SelectModel
export const postSelect = {
  id: true,
  creatorId: true,
  clubId: true,
  title: true,
  content: true,
  images: true,
  createdAt: true,
  updatedAt: true,
  creator: { select: userSummarySelect },
  workoutTemplate: { select: workoutTemplateSelect },
  _count: { select: { likes: true } },
} satisfies Prisma.PostSelect;

export const postLikeIdSelect = { id: true } satisfies Prisma.LikeSelect;

export const postListSelect = (userId?: string, byUser = false) => ({
  ...postSelect,
  _count: { select: { likes: true, ...(byUser && { comments: true }) } },
  ...(userId && { likes: { where: { userId }, select: { userId: true } } }),
}) satisfies Prisma.PostSelect;

// datatypeModel
export type CreatePostData = {
  creatorId: string;
  content: string;
  images: string[];
  title?: string;
  clubId?: string;
  workoutTemplateId?: string;
};

export type UpdatePostData = {
  title?: string;
  content?: string;
  existingImages?: string[];
  images: string[];
  clubId?: string;
  workoutTemplateId?: string;
};

