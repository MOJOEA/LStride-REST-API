import { Router } from "express";
import { getPostsController, getPostByIdController } from "../controllers/post.controller";
import {createPostController, updatePostController } from "../controllers/post.controller";
import { uploadPostImages, } from "../middleware/upload_domain/upload_post.middleware";

const router = Router();

router.get(
    "/",
    getPostsController
);

router.get(
    "/:id",
    getPostByIdController
);

router.post(
  "/",
  uploadPostImages,
  createPostController
);

router.put(
  "/:id",
  uploadPostImages,
  updatePostController
);

export default router;
