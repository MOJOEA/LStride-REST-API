
import path from "path";
import { createImageUploadMiddleware } from "../upload_images.middleware";

export const uploadProfileImage = createImageUploadMiddleware(
  path.join(process.cwd(), "uploads/profile"),
);
