
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDirs = {
  profileImage: path.join(process.cwd(), "uploads/club_profile"),
  bannerImage: path.join(process.cwd(), "uploads/club_banner"),
};

Object.values(uploadDirs).forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination: (_req, file, cb) => {
    if (file.fieldname === "profileImage") {
      cb(null, uploadDirs.profileImage);
    } else if (file.fieldname === "bannerImage") {
      cb(null, uploadDirs.bannerImage);
    } else {
    }
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const fileFilter = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// ฟังก์ชัน: อัปโหลดรูปโปรไฟล์และรูปแบนเนอร์ของคลับ
export const uploadClubImages = upload.fields([
  { name: "profileImage", maxCount: 1 },
  { name: "bannerImage", maxCount: 1 },
]);
