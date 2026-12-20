import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const postSelect = {
  id: true,
  creatorId: true,
  clubId: true,
  title: true,
  content: true,
  images: true,
  workoutTemplateId: true,
  createdAt: true,
  updatedAt: true,
  creator: { select: userSummarySelect },
  _count: { select: { likes: true } },
} satisfies Prisma.PostSelect;

export const postsByUserSelect = {
  ...postSelect,
  _count: { select: { likes: true, comments: true } },
} satisfies Prisma.PostSelect;
export const postLikeIdSelect = { id: true } satisfies Prisma.LikeSelect;
export const postListWithCurrentUserLikeSelect = (userId: string) => ({
  ...postSelect,
  likes: { where: { userId }, select: { userId: true } },
}) satisfies Prisma.PostSelect;
export const postsByUserWithCurrentUserLikeSelect = (userId: string) => ({
  ...postsByUserSelect,
  likes: { where: { userId }, select: { userId: true } },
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

