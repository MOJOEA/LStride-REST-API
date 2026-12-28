import path from "path";
import { createImageUploadMiddleware } from "../upload_images.middleware";

export const uploadPostImages = createImageUploadMiddleware(
  path.join(process.cwd(), "uploads/posts"),
).array("images", 10);
