import { cleanupUploadedImages, deleteUploadedImages } from "../utils/uploadedImageFiles";

export const deleteExerciseImages = (images: string[]) => deleteUploadedImages(images, "exercises");
export const cleanupUploadedExerciseImages = (files: Express.Multer.File[]) => cleanupUploadedImages(files, "exercises");
