
import path from "path";
import { createImageUploadMiddleware } from "../upload_images.middleware";

export const uploadBodyImage = createImageUploadMiddleware(
  path.join(process.cwd(), "uploads/body"),
);
