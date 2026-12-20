import fs from "fs/promises";
import path from "path";

const getExerciseImagePath = (image: string) => {
  const prefix = "/uploads/exercises/";
  if (!image.startsWith(prefix)) return null;

  const filename = image.slice(prefix.length);
  if (!filename || path.basename(filename) !== filename) return null;
  return path.join(process.cwd(), "uploads/exercises", filename);
};

export const deleteExerciseImages = async (images: string[]) => {
  await Promise.all(images.map(async (image) => {
    const filePath = getExerciseImagePath(image);
    if (!filePath) return;

    try {
      await fs.unlink(filePath);
    } catch (error: any) {
      if (error.code !== "ENOENT") throw error;
    }
  }));
};

export const cleanupUploadedExerciseImages = async (files: Express.Multer.File[]) => {
  await deleteExerciseImages(files.map((file) => `/uploads/exercises/${file.filename}`));
};
