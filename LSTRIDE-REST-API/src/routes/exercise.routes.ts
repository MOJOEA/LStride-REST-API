import { Router } from "express";
import { getExercisesController, getExerciseByIdController } from "../controllers/exercise.controller";
import { createExerciseController, updateExerciseController, deleteExerciseController  } from "../controllers/exercise.controller";
import { uploadExerciseImages } from "../middleware/upload_domain/upload_exercise.middleware";
import { requireAdmin } from "../middleware/requireAdmin.middleware";

const router = Router();

router.get(
  "/", 
  getExercisesController
);

router.get(
  "/:id",
  getExerciseByIdController
);

//-------------------------------------- ADMIN --------------------------------------//

router.post(
  "/",
  requireAdmin,
  uploadExerciseImages,
  createExerciseController
);

router.put(
  "/:id",
  requireAdmin,
  uploadExerciseImages,
  updateExerciseController
);

router.delete(
  "/:id",
  requireAdmin,
  deleteExerciseController
);


export default router;
