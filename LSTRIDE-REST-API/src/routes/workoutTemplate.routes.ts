import { Router } from "express";

import { getWorkoutTemplatesController, getWorkoutTemplateByIdController } from "../controllers/workoutTemplate.controller";
import { createWorkoutTemplateController, updateWorkoutTemplateController, deleteWorkoutTemplateController, } from "../controllers/workoutTemplate.controller";

const router = Router();

router.get(
  "/",
  getWorkoutTemplatesController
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
