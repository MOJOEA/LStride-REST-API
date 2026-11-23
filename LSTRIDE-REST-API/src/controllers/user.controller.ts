
import { Request, Response } from "express";
import { UserStatus } from "@prisma/client";
import { updateProfile, getMe, getUsers, getUserById } from "../services/user.service";

// ฟังก์ชัน: ดึงข้อมูลผู้ใช้ปัจจุบัน
export const getMeController = async (req: Request, res: Response) => {
  try {
    const user = await getMe(req.user!.id);
    return res.status(200).json({ success: true, data: user, });
  } catch (error) {
    console.error("Get me error:", error);
    return res.status(500).json({ success: false, message: "Internal server error", });
  }
};

// ฟังก์ชัน: ดึงรายการผู้ใช้ทั้งหมด
export const getUsersController = async (req: Request, res: Response) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);
    const name = typeof req.query.name === "string" ? req.query.name.trim() : undefined;
    const email = typeof req.query.email === "string" ? req.query.email.trim() : undefined;
    const status = typeof req.query.status === "string" ? req.query.status.trim() : undefined;

    if (status && !Object.values(UserStatus).includes(status as UserStatus)) {
      return res.status(400).json({ message: "Invalid user status" });
    }

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const users = await getUsers({ limit, start, name, email, status: status as UserStatus | undefined, });

    return res.status(200).json({ success: true, data: users, });
  } catch (error) {
    return handleUserError(res, error, "getUsersController");
  }
};

// ฟังก์ชัน: ดึงข้อมูลผู้ใช้ตาม ID
export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const user = await getUserById(uid as string);
    return res.status(200).json({ success: true, data: user, });
  } catch (error) {
    return handleUserError(res, error, "getUserByIdController");
  }
};

// ฟังก์ชัน: อัปเดตข้อมูลโปรไฟล์ผู้ใช้
export const updateProfileController = async (req: Request, res: Response) => {
  try {
    const tokenUid = req.user!.id;
    const { uid } = req.params;
    const { currentPassword, newPassword, name, gender, bio } = req.body;

    if (!uid || uid !== tokenUid) {
      return res.status(403).json({ message: "Unauthorized user" });
    }

    if (!currentPassword) {
      return res.status(400).json({ message: "Current password is required" });
    }

    const profileImage = req.file
      ? `/uploads/profile/${req.file.filename}`
      : undefined;

    const user = await updateProfile( tokenUid, { name, gender, bio }, currentPassword, newPassword, profileImage );
    return res.status(200).json({ message: "Profile updated successfully", user,});
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "INVALID_PASSWORD") {
        return res.status(401).json({ message: "Current password is incorrect" });
      }

      if (error.message === "USER_NOT_FOUND") {
        return res.status(404).json({ message: "User not found" });
      }
    }

    return res.status(500).json({ message: "Failed to update profile" });
  }
};

//---------------------------------------------------------------------------------------------------

// ฟังก์ชัน: จัดการ Error ของ User
const handleUserError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error && error.message === "USER_NOT_FOUND") {
    return res.status(404).json({ message: "User not found" });
  }
  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};
