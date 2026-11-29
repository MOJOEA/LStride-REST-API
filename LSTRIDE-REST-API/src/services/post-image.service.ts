
import fs from "fs/promises";
import path from "path";
import type { PostImagePath } from "../model/postImage.model";

// ฟังก์ชัน: แปลง URL เป็นตำแหน่งไฟล์
const getPostImagePath = (image: PostImagePath) => {
  const prefix = "/uploads/posts/";
  if (!image.startsWith(prefix)) return null;

  const filename = image.slice(prefix.length);
  if (!filename || path.basename(filename) !== filename) return null;
  return path.join(process.cwd(), "uploads/posts", filename);
};

// ฟังก์ชัน: ลบไฟล์ภาพจริง
export const deletePostImages = async (images: PostImagePath[]) => {
  await Promise.all(
    images.map(async (image) => {
      const filePath = getPostImagePath(image);
      if (!filePath) return;

      try {
        await fs.unlink(filePath);
      } catch (error: any) {
        if (error.code !== "ENOENT") throw error;
      }
    })
  );
};

// ฟังก์ชัน: ลบไฟล์ภาพที่อัปโหลดใหม่เมื่อเกิดข้อผิดพลาด
export const cleanupUploadedImages = async (files: Express.Multer.File[]) => {
  await deletePostImages(
    files.map((file) => `/uploads/posts/${file.filename}`)
  );
};
