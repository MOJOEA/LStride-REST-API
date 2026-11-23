import { Router } from "express";

import {
  getWorkoutTemplateDetailsController,
  createWorkoutTemplateDetailController,
  updateWorkoutTemplateDetailController,
  deleteWorkoutTemplateDetailController,
} from "../controllers/workoutTemplateDetail.controller";

const router = Router();


router.get(
  "/:templateId",
  getWorkoutTemplateDetailsController
);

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