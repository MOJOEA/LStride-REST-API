
import { Request, Response } from "express";
import { handlePostError, parseExistingImages } from "../Error/post.controller.error";
import { createPost, updatePost, getPosts, getPostById, getPostClubById, getPostsByUserId } from "../services/post.service";
import { deletePostImages, cleanupUploadedImages } from "../services/post-image.service";

// ฟังก์ชัน: สร้าง Post
export const createPostController = async (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || [];

  try {
    const userId = req.user!.id;
    const images = files.map((file) => `/uploads/posts/${file.filename}`);
    const { title, content, clubId, workoutTemplateId, activityHistoryId } = req.body;

    if ( !title || title.trim() === "" || !content || content.trim() === "" ) {
      await cleanupUploadedImages(files);
      return res.status(400).json({ message: "Content is required" });
    }

    const post = await createPost({
      creatorId: userId,
      content,
      title: title || undefined,
      images,
      clubId: clubId || undefined,
      workoutTemplateId: workoutTemplateId || undefined,
      activityHistoryId: activityHistoryId || undefined,
    });

    return res.status(201).json({ data: post });
  } catch (error) {
    await cleanupUploadedImages(files);
    return handlePostError(res, error, "create");
  }
};

// ฟังก์ชัน: แก้ไข Post
export const updatePostController = async (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || [];
  let databaseUpdated = false;

  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const { title, content, clubId, workoutTemplateId, activityHistoryId } = req.body;

    const existingImages = parseExistingImages(req.body.existingImages);
    const newImages = files.map((file) => `/uploads/posts/${file.filename}`);

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const result = await updatePost(id, userId, {
      title: title || undefined,
      content: content || undefined,
      existingImages,
      newImages,
      clubId: clubId || undefined,
      workoutTemplateId: workoutTemplateId || undefined,
      activityHistoryId: activityHistoryId || undefined,
    });

    databaseUpdated = true;

    try {
      await deletePostImages(result.removedImages);
    } catch {
    }

    return res.status(200).json({ data: result.post });
  } catch (error) {
    if (!databaseUpdated) {
      await cleanupUploadedImages(files);
    }

    return handlePostError(res, error, "update");
  }
};

// ฟังก์ชัน: ดึงรายการ Post
export const getPostsController = async (req: Request, res: Response) => {
  try {
    const limit = req.query.limit ? Number(req.query.limit) : 50;
    const start = req.query.start ? Number(req.query.start) : 0;
    const posts = await getPosts(limit, start);
    
    return res.status(200).json({ data: posts });
  } catch (error) {
    return handlePostError(res, error, "getPosts");
  }
};

// ฟังก์ชัน: ดึง Post ตาม ID
export const getPostByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await getPostById(id as string);

    if (!post) return res.status(404).json({ message: "Post not found" });
    return res.status(200).json({ data: post });
  } catch (error) {
    return handlePostError(res, error, "get");
  }
};

// ฟังก์ชัน: ดึง Post ของ Club ตาม ID
export const getPostClubByIdController = async (req: Request, res: Response) => {
  try {
    const { cid } = req.params;
    const post = await getPostClubById(cid as string);

    if (!post) return res.status(404).json({ message: "Post not found" });
    return res.status(200).json({ data: post });
  } catch (error) {
    return handlePostError(res, error, "get");
  }
};

// ฟังก์ชัน: ดึงโพสต์ทั้งหมดของผู้ใช้
export const getPostsByUserIdController = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    const posts = await getPostsByUserId(uid as string, limit, start);

    return res.status(200).json({ 
      data: posts, 
    });
  } catch (error) {
    return handlePostError(res, error, "getByUser");
  }
};
