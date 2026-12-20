import { cleanupUploadedImages as cleanupImages, deleteUploadedImages } from "../utils/uploadedImageFiles";
import type { PostImagePath } from "../model/postImage.model";

export const deletePostImages = (images: PostImagePath[]) => deleteUploadedImages(images, "posts");
export const cleanupUploadedImages = (files: Express.Multer.File[]) => cleanupImages(files, "posts");
