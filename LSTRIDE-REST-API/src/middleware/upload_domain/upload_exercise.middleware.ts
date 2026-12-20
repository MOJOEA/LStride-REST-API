import path from "path";
import { createImageUploadMiddleware } from "../upload_images.middleware";

export const uploadExerciseImages = createImageUploadMiddleware(
  path.join(process.cwd(), "uploads/exercises"),
).array("images", 10);
