import fs from "fs";
import multer from "multer";
import path from "path";

type ImageUploadDirectories = string | Record<string, string>;

export const createImageUploadMiddleware = (directories: ImageUploadDirectories) => {
  const uploadDirs = typeof directories === "string" ? { default: directories } : directories;
  Object.values(uploadDirs).forEach((directory) => {
    if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true });
  });

  return multer({
    storage: multer.diskStorage({
      destination: (_req, file, cb) => {
        const directory = typeof directories === "string" ? directories : uploadDirs[file.fieldname];
        if (!directory) return cb(new Error("Invalid image field"), "");
        cb(null, directory);
      },
      filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
      },
    }),
    fileFilter: (_req, file, cb) => {
      if (file.mimetype.startsWith("image/")) cb(null, true);
      else cb(new Error("Only image files are allowed"));
    },
    limits: { fileSize: 5 * 1024 * 1024 },
  });
};
