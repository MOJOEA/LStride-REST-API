import fs from "fs/promises";
import path from "path";

export const getUploadedImagePaths = (files: Express.Multer.File[], directory: string) =>
  files.map((file) => `/uploads/${directory}/${file.filename}`);

const getImageFilePath = (image: string, directory: string) => {
  const prefix = `/uploads/${directory}/`;
  if (!image.startsWith(prefix)) return null;

  const filename = image.slice(prefix.length);
  if (!filename || path.basename(filename) !== filename) return null;
  return path.join(process.cwd(), "uploads", directory, filename);
};

export const deleteUploadedImages = async (images: string[], directory: string) => {
  await Promise.all(images.map(async (image) => {
    const filePath = getImageFilePath(image, directory);
    if (!filePath) return;

    try {
      await fs.unlink(filePath);
    } catch (error) {
      if (!error || typeof error !== "object" || !("code" in error) || error.code !== "ENOENT") {
        throw error;
      }
    }
  }));
};

export const cleanupUploadedImages = (files: Express.Multer.File[], directory: string) =>
  deleteUploadedImages(getUploadedImagePaths(files, directory), directory);
