
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

type CreatePostData = {
  creatorId: string;
  title?: string;
  content: string;
  images: string[];
  clubId?: string;
  workoutTemplateId?: string;
  activityHistoryId?: string;
};

type UpdatePostData = {
  title?: string;
  content?: string;
  existingImages?: string[];
  newImages: string[];
  clubId?: string;
  workoutTemplateId?: string;
  activityHistoryId?: string;
};

const creatorSelect = {
  id: true,
  name: true,
  email: true,
  profileImage: true,
} satisfies Prisma.UserSelect;

const postInclude = {
  creator: { select: creatorSelect },
  _count: { select: { likes: true } },
} satisfies Prisma.PostInclude;

// ฟังก์ชัน: ดึงรายการโพสต์
export const getPosts = async (limit: number, start: number) => {
  return prisma.post.findMany({
    skip: start,
    take: limit,
    orderBy: { createdAt: "desc" },
    include: postInclude,
  });
};

// ฟังก์ชัน: ดึงรายละเอียดโพสต์
export const getPostById = async (postId: string) => {
  return prisma.post.findUnique({
    where: { id: postId },
    include: postInclude,
  });
};

// ฟังก์ชัน: ดึงโพสต์ของคลับ
export const getPostClubById = async (clubId: string) => {
  return prisma.post.findMany({
    where: { clubId },
    include: postInclude,
  });
};

// ฟังก์ชัน: ดึงโพสต์ทั้งหมดของผู้ใช้
export const getPostsByUserId = async (uid: string, limit: number, start: number) => {
  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: { id: true },
  });

  if (!user) throw new Error("USER_NOT_FOUND");

  return prisma.post.findMany({
    where: { creatorId: uid },
    include: {
      ...postInclude,
      _count: { select: { likes: true, comments: true } },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });
};

// ฟังก์ชัน: สร้างโพสต์
export const createPost = async (data: CreatePostData) => {
  return prisma.post.create({
    data: {
      creatorId: data.creatorId,
      title: data.title ?? null,
      content: data.content,
      images: (data.images as Prisma.InputJsonValue) ?? Prisma.JsonNull,
      clubId: data.clubId ?? null,
      workoutTemplateId: data.workoutTemplateId ?? null,
      activityHistoryId: data.activityHistoryId ?? null,
    },
  });
};

// ฟังก์ชัน: แก้ไขโพสต์
export const updatePost = async (postId: string, userId: string, data: UpdatePostData) => {
  const post = await prisma.post.findUnique({ where: { id: postId } });

  if (!post) throw new Error("POST_NOT_FOUND");
  if (post.creatorId !== userId) throw new Error("FORBIDDEN");

  const oldImages = Array.isArray(post.images)
    ? post.images.filter((image): image is string => typeof image === "string")
    : [];

  const existingImages = data.existingImages ?? oldImages;

  if (existingImages.some((image) => !oldImages.includes(image))) {
    throw new Error("INVALID_POST_IMAGE");
  }

  const removedImages = oldImages.filter((image) => !existingImages.includes(image));
  const images = [...existingImages, ...data.newImages];

  const updatedPost = await prisma.post.update({
    where: { id: postId },
    data: {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.content !== undefined && { content: data.content }),
      ...(images !== undefined && { images: images as Prisma.InputJsonValue }),
      ...(data.clubId !== undefined && { clubId: data.clubId }),
      ...(data.workoutTemplateId !== undefined && { workoutTemplateId: data.workoutTemplateId }),
      ...(data.activityHistoryId !== undefined && { activityHistoryId: data.activityHistoryId }),
    },
  });

  return { post: updatedPost, removedImages };
};
