
import { Request, Response } from "express";
import { handleUserError } from "../Error/user.controller.error";
import { UserStatus } from "@prisma/client";
import { updateProfile, getUsers, getUserById, updateUserStatus } from "../services/user.service";
import { getPagination } from "../utils/pagination";
import { isEnumValue } from "../utils/isEnumValue";

// ฟังก์ชัน: ดึงรายการผู้ใช้ทั้งหมด
export const getUsersController = async (req: Request, res: Response) => {
  try {
    const { limit, start } = getPagination(req.query);
    const name = typeof req.query.name === "string" ? req.query.name.trim() : undefined;
    const email = typeof req.query.email === "string" ? req.query.email.trim() : undefined;
    const status = typeof req.query.status === "string" ? req.query.status.trim() : undefined;

    if (status && !isEnumValue(UserStatus, status)) {
      return res.status(400).json({ message: "Invalid user status" });
    }

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const users = await getUsers({ limit, start, name, email, status: status as UserStatus | undefined, });

    return res.status(200).json({ data: users, });
  } catch (error) {
    return handleUserError(res, error, "getUsersController");
  }
};

// ฟังก์ชัน: ดึงข้อมูลผู้ใช้ตาม ID
export const getUserByIdController = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const user = await getUserById(uid as string, req.user!.id);
    return res.status(200).json({ data: user, });
  } catch (error) {
    return handleUserError(res, error, "getUserByIdController");
  }
};

// ฟังก์ชัน: อัปเดตข้อมูลโปรไฟล์ผู้ใช้
export const updateProfileController = async (req: Request, res: Response) => {
  try {
    const tokenUid = req.user!.id;
    const { currentPassword, newPassword, name, gender, bio } = req.body;

    if (!currentPassword) {
      return res.status(400).json({ message: "Current password is required" });
    }

    const profileImage = req.file
      ? `/uploads/profile/${req.file.filename}`
      : undefined;

    await updateProfile( tokenUid, { name, gender, bio }, currentPassword, newPassword, profileImage );
    return res.status(200).json({ message: "Profile updated successfully" });
  } catch (error) {
    return handleUserError(res, error, "updateProfileController");
  }
};

export const updateUserStatusController = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const { status } = req.body;

    if (!isEnumValue(UserStatus, status)) {
      return res.status(400).json({ message: "Invalid user status" });
    }

    await updateUserStatus(uid as string, status);
    return res.status(200).json({ message: "User status updated successfully" });
  } catch (error) {
    return handleUserError(res, error, "updateUserStatusController");
  }
};
