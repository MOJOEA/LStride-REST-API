import { Router } from "express";

import { getPublicWorkoutTemplatesController, getMyWorkoutTemplatesController, getFollowingWorkoutTemplatesController, getWorkoutTemplateByIdController } from "../controllers/workoutTemplate.controller";
import { createWorkoutTemplateController, updateWorkoutTemplateController, deleteWorkoutTemplateController, } from "../controllers/workoutTemplate.controller";

const router = Router();

// GET PUBLIC + FOLLOWERS_ONLY
router.get(
  "/",
  getPublicWorkoutTemplatesController
);

// GET MY
router.get(
  "/me",
  getMyWorkoutTemplatesController
);

// GET FOLLOWING
router.get(
  "/following",
  getFollowingWorkoutTemplatesController
);

router.get(
  "/:templateId",
  getWorkoutTemplateByIdController
);

// CREATE
router.post(
  "/",
  createWorkoutTemplateController
);

// UPDATE
router.put(
  "/:id",
  updateWorkoutTemplateController
);

// DELETE
router.delete(
  "/:id",
  deleteWorkoutTemplateController
);

export default router;