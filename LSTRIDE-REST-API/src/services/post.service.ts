
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { postSelect, postLikeIdSelect, postListSelect, type CreatePostData, type UpdatePostData } from "../model/post.model";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";

const getPostOrThrow = async (postId: string) => {
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) throw new Error("POST_NOT_FOUND");
  return post;
};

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
    select: postListSelect(myid),
  });

  const postIds = posts.map(({ id }) => id);
  const reports = postIds.length && myid
    ? await prisma.report.findMany({ where: { reporterId: myid, postId: { in: postIds } }, select: { postId: true } })
    : [];
  const reportedPostIds = new Set(reports.map(({ postId }) => postId));

  return posts.map(({ likes, creatorId, ...post }) => ({
    ...post,
    creatorId,
    likethis: Array.isArray(likes) && Boolean(likes.length),
    reportthis: creatorId === myid ? null : reportedPostIds.has(post.id),
  }));
};



// ฟังก์ชัน: ดึงรายละเอียดโพสต์
export const getPostById = async (postId: string, userId?: string) => {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: postSelect,
  });
  if (!post) return null;

  const [likethis, reported] = userId
    ? await Promise.all([
        getLikeThis(userId, postId),
        prisma.report.findFirst({ where: { reporterId: userId, postId }, select: { id: true } }),
      ])
    : [false, null];
  return {
    ...post,
    likethis,
    reportthis: post.creatorId === userId ? null : Boolean(reported),
  };
};


// ฟังก์ชัน: ลบโพสต์โดยเจ้าของหรือ Admin
export const deletePost = async (postId: string, userId: string, isAdmin: boolean) => {
  const post = await getPostOrThrow(postId);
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
    data: { ...data, images: (data.images as Prisma.InputJsonValue) ?? Prisma.JsonNull, },
  });
};

// ฟังก์ชัน: แก้ไขโพสต์
export const updatePost = async (postId: string, userId: string, data: UpdatePostData) => {
  const post = await getPostOrThrow(postId);
  if (post.creatorId !== userId) throw new Error("FORBIDDEN");

  const oldImages = Array.isArray(post.images)
    ? post.images.filter((image): image is string => typeof image === "string")
    : [];

  const existingImages = data.existingImages ?? oldImages;

  if (existingImages.some((image) => !oldImages.includes(image))) {
    throw new Error("INVALID_POST_IMAGE");
  }

  const removedImages = oldImages.filter((image) => !existingImages.includes(image));
  const images = [...existingImages, ...data.images];
  const { existingImages: _existingImages, images: _newImages, workoutTemplateId, ...postFields } = data;
  const updateData: Prisma.PostUpdateInput = {
    ...omitNoUpdateValues({ ...postFields, images: images as Prisma.InputJsonValue }),
    ...(workoutTemplateId !== undefined && { workoutTemplateId }),
  };

  const updatedPost = await prisma.post.update({
    where: { id: postId },
    data: updateData,
  });

  return { post: updatedPost, removedImages };
};

const getLikeThis = async (userId: string, postId: string): Promise<boolean> => {
  return !!(await prisma.like.findUnique({
    where: { userId_postId: { userId, postId } },
    select: postLikeIdSelect,
  }));
};

