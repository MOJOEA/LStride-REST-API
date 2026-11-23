
import { Router } from "express";
import { createActivityHistoryController } from "../controllers/activityHistory.controller";

const router = Router();

router.post(
  "/",
  createActivityHistoryController
);

export default router;
