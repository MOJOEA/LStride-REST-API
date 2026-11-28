import { Router } from "express";

import {
  createWorkoutTemplateDetailController,
  updateWorkoutTemplateDetailController,
  deleteWorkoutTemplateDetailController,
} from "../controllers/workoutTemplateDetail.controller";

const router = Router();

router.post(
  "/:templateId",
  createWorkoutTemplateDetailController
);

router.put(
  "/:detailId",
  updateWorkoutTemplateDetailController
);

router.delete(
  "/:detailId",
  deleteWorkoutTemplateDetailController
);

export default router;