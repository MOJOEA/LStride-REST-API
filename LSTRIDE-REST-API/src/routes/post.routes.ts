import { Router } from "express";
import { getPostsController, getPostByIdController, getPostClubByIdController, getPostsByUserIdController } from "../controllers/post.controller";
import {createPostController, updatePostController } from "../controllers/post.controller";
import { uploadPostImages, } from "../middleware/upload_post.middleware";

const router = Router();

router.get(
    "/",
    getPostsController
);

router.get(
    "/:id",
    getPostByIdController
);

router.get(
    "/club/:cid",
    getPostClubByIdController
);

router.get(
    "/user/:uid",
    getPostsByUserIdController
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