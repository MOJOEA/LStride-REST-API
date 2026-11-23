import { Router } from "express";
import { getExercisesController, getExerciseByIdController } from "../controllers/exercise.controller";
import { createExerciseController, updateExerciseController, deleteExerciseController  } from "../controllers/exercise.controller";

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
  createExerciseController
);

router.put(
  "/:id",
  updateExerciseController
);

router.delete(
  "/:id",
  deleteExerciseController
);


export default router;