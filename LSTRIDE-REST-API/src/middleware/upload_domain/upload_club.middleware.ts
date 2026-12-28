
import path from "path";
import { createImageUploadMiddleware } from "../upload_images.middleware";

const upload = createImageUploadMiddleware({
  profileImage: path.join(process.cwd(), "uploads/club_profileImage"),
  bannerImage: path.join(process.cwd(), "uploads/club_banner"),
});

// ฟังก์ชัน: อัปโหลดรูปโปรไฟล์และรูปแบนเนอร์ของคลับ
export const uploadClubImages = upload.fields([
  { name: "profileImage", maxCount: 1 },
  { name: "bannerImage", maxCount: 1 },
]);
