
import { Request, Response } from "express";
import { handlePostError, parseExistingImages } from "../Error/post.controller.error";
import { createPost, updatePost, getPosts, getPostById, deletePost } from "../services/post.service";
import { deletePostImages, cleanupUploadedImages } from "../services/post-image.service";

// ฟังก์ชัน: สร้าง Post
export const createPostController = async (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || [];

  try {
    const userId = req.user!.id;
    const images = files.map((file) => `/uploads/posts/${file.filename}`);
    const { title, content, clubId, workoutTemplateId } = req.body;
    const normalizedTitle = typeof title === "string" ? title.trim() : undefined;

    if (title !== undefined && typeof title !== "string") {
      await cleanupUploadedImages(files);
      return res.status(400).json({ message: "Title must be a string" });
    }

    if (typeof content !== "string" || !content.trim()) {
      await cleanupUploadedImages(files);
      return res.status(400).json({ message: "Content is required" });
    }

    const post = await createPost({
      creatorId: userId,
      content,
      ...(normalizedTitle ? { title: normalizedTitle } : {}),
      images,
      clubId: clubId || undefined,
      workoutTemplateId: workoutTemplateId || undefined,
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
    const { title, content, clubId, workoutTemplateId } = req.body;

    const existingImages = parseExistingImages(req.body.existingImages);
    const newImages = files.map((file) => `/uploads/posts/${file.filename}`);

    const result = await updatePost(id as string, userId, {
      title: title || undefined,
      content: content || undefined,
      ...(existingImages !== undefined && { existingImages }),
      newImages,
      clubId: clubId || undefined,
      workoutTemplateId: workoutTemplateId || undefined,
    });

    databaseUpdated = true;

    try {
      await deletePostImages(result.removedImages);
    } catch {
    }

    return res.status(200).json({ message: "Post updated successfully" });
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
    const myid = req.user!.id
    const cid = req.query.cid as string | undefined;
    const uid = req.query.uid as string | undefined;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    const posts = await getPosts(myid, limit, start, cid, uid);
    
    return res.status(200).json({ data: posts });
  } catch (error) {
    return handlePostError(res, error, req.query.uid ? "getByUser" : "getPosts");
  }
};

// ฟังก์ชัน: ดึง Post ตาม ID
export const getPostByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await getPostById(id as string, req.user!.id);

    if (!post) return res.status(404).json({ message: "Post not found" });
    return res.status(200).json({ data: post });
  } catch (error) {
    return handlePostError(res, error, "get");
  }
};

// ฟังก์ชัน: ลบโพสต์โดยเจ้าของหรือ Admin
export const deletePostController = async (req: Request, res: Response) => {
  try {
    const pid = req.params.pid;
    const user = req.user as { id: string; role: string };
    const uid = user.id;
    const isAdmin = user.role === "ADMIN";
  const images = await deletePost( pid as string, uid, isAdmin);

    try {
      await deletePostImages(images);
    } catch {
    }

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    return handlePostError(res, error, "delete");
  }
};

