import { Router } from "express";

import { getClubsController, getClubByIdController, } from "../controllers/club.controller";
import { createClubController, updateClubController, deleteClubController, } from "../controllers/club.controller";
import { uploadClubImages } from "../middleware/upload_domain/upload_club.middleware";

const router = Router();

// 4. ดึงรายการ Club
router.get(
  "/",
  getClubsController
);

// 5. ดึง Club ด้วย ID
router.get(
  "/:clubId",
  getClubByIdController
);

// 1. สร้าง Club
router.post(
  "/",
  uploadClubImages,
  createClubController
);

// 2. แก้ไข Club
router.put(
  "/:clubId",
  uploadClubImages,
  updateClubController
);

// 3. ลบ Club
router.delete(
  "/:clubId",
  deleteClubController
);

export { router as clubRoutes };