import { Router } from "express";
import { getExercisesController, getExerciseByIdController } from "../controllers/exercise.controller";
import { createExerciseController, updateExerciseController, deleteExerciseController  } from "../controllers/exercise.controller";
import { uploadExerciseImages } from "../middleware/upload_exercise.middleware";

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
  uploadExerciseImages,
  createExerciseController
);

router.put(
  "/:id",
  uploadExerciseImages,
  updateExerciseController
);

router.delete(
  "/:id",
  deleteExerciseController
);


export default router;
