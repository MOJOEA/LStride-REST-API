
import { UserStatus } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { hashPassword, comparePassword } from "../utils/password";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";
import { formatUser, userSummarySelect, userPasswordSelect, userStatusSelect, userProfileSelect as userSelect, type UpdateProfileData, type UserListOptions } from "../model/user.model";

export const getMe = async (userId: string) => {
  return prisma.user.findUnique({
    where: { id: userId },
    select: userSummarySelect,
  });
};

// ฟังก์ชัน: แก้ไขโปรไฟล์ผู้ใช้
export const updateProfile = async ( userId: string, data: UpdateProfileData, currentPassword: string, newPassword?: string, profileImage?: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: userPasswordSelect,
  });

  if (!user) throw new Error("USER_NOT_FOUND");
  if (!user.password) throw new Error("INVALID_PASSWORD");

  const isPasswordValid = await comparePassword(currentPassword, user.password);
  if (!isPasswordValid) throw new Error("INVALID_PASSWORD");

  const hashedPassword = newPassword ? await hashPassword(newPassword) : undefined;

  return prisma.user.update({
    where: { id: userId },
    data: omitNoUpdateValues({ ...data, profileImage, password: hashedPassword }),
    select: userSelect,
  });
};

// ฟังก์ชัน: ดึงรายการผู้ใช้ทั้งหมด
export const getUsers = async (options: UserListOptions) => {
  const { limit, start, name, email, status } = options;

  const users = await prisma.user.findMany({
    where: {
      ...(name && { name: { contains: name, mode: "insensitive" } }),
      ...(email && { email: { contains: email, mode: "insensitive" } }),
      ...(status && { status }),
    },
    select: userSummarySelect,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });

  return users;
};

export const updateUserStatus = async (userId: string, status: UserStatus) => {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!user) throw new Error("USER_NOT_FOUND");

  return prisma.user.update({
    where: { id: userId },
    data: { status },
    select: userStatusSelect,
  });
};

// ฟังก์ชัน: ดึงข้อมูลผู้ใช้ตาม ID
export const getUserById = async (uid: string, currentUserId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: userSelect,
  });

  if (!user) throw new Error("USER_NOT_FOUND");

  const followthis = uid === currentUserId
    ? null
    : !!(await prisma.follow.findUnique({
        where: { followerId_followingId: { followerId: currentUserId, followingId: uid } },
        select: userSummarySelect,
      }));

  return { ...formatUser(user), followthis };
};
