
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { postInclude, postsByUserInclude, type CreatePostData, type UpdatePostData } from "../model/post.model";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";

// ฟังก์ชัน: ดึงรายการโพสต์
export const getPosts = async ( myid: string | undefined, limit: number, start: number, cid?: string, uid?: string ) => {
  const posts = await prisma.post.findMany({
    where: {
      ...(cid ? { clubId: cid } : {}),
      ...(uid ? { creatorId: uid } : {}),
    },
    skip: start,
    take: limit,
    orderBy: { createdAt: "desc" },
    include: {
      ...(uid ? postsByUserInclude : postInclude),
      ...(myid ? { likes: { where: { userId: myid }, select: { userId: true } } } : {}),
    },
  });

  return posts.map(({ likes, ...post }) => ({
    ...post,
    likethis: Boolean(likes?.length),
  }));
};



// ฟังก์ชัน: ดึงรายละเอียดโพสต์
export const getPostById = async (postId: string, userId?: string) => {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: postInclude,
  });
  if (!post) return null;

  const likethis = userId ? await getLikeThis(userId, postId) : false;
  return { ...post, likethis };
};


// ฟังก์ชัน: ลบโพสต์โดยเจ้าของหรือ Admin
export const deletePost = async (postId: string, userId: string, isAdmin: boolean) => {
  const post = await prisma.post.findUnique({ where: { id: postId } });

  if (!post) throw new Error("POST_NOT_FOUND");
  if (post.creatorId !== userId && !isAdmin) throw new Error("FORBIDDEN");

  const images = Array.isArray(post.images)
    ? post.images.filter((image): image is string => typeof image === "string")
    : [];

  await prisma.post.delete({ where: { id: postId } });
  return images;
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
    data: omitNoUpdateValues({
      title: data.title,
      content: data.content,
      images: images as Prisma.InputJsonValue,
      clubId: data.clubId,
      workoutTemplateId: data.workoutTemplateId,
    }),
  });

  return { post: updatedPost, removedImages };
};

const getLikeThis = async (userId: string, postId: string): Promise<boolean> => {
  return !!(await prisma.like.findUnique({
    where: { userId_postId: { userId, postId } },
    select: { id: true },
  }));
};

