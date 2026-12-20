import { Router } from "express";
import multer from "multer";
import { askExerciseAssistantController, findExercisesFromImageController, translateEnglishToThaiController } from "../controllers/ai.controller";

const router = Router();
const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (file.mimetype.startsWith("image/")) callback(null, true);
    else callback(new Error("Only image files are allowed"));
  },
});

router.post("/chat", askExerciseAssistantController);
router.post("/exercises-from-image", uploadImage.single("image"), findExercisesFromImageController);
router.post("/translate", translateEnglishToThaiController);

export default router;
