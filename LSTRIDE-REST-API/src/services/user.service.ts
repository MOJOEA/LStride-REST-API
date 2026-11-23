
import { UserStatus, Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { hashPassword, comparePassword } from "../utils/password";

const userSelect = {
  id: true,
  name: true,
  gender: true,
  email: true,
  bio: true,
  profileImage: true,
  _count: {
    select: {
      following: true,
      followers: true,
    },
  },
} satisfies Prisma.UserSelect;

type UserPayload = Prisma.UserGetPayload<{
  select: typeof userSelect;
}>;

const formatUser = (user: UserPayload) => ({
  id: user.id,
  name: user.name,
  gender: user.gender,
  email: user.email,
  bio: user.bio,
  profileImage: user.profileImage,
  followingCount: user._count.following,
  followerCount: user._count.followers,
});

// ฟังก์ชัน: ดึงข้อมูลผู้ใช้ปัจจุบัน
export const getMe = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: userSelect,
  });

  if (!user) throw new Error("User not found");

  return formatUser(user);
};

// ฟังก์ชัน: แก้ไขโปรไฟล์ผู้ใช้
export const updateProfile = async (
  userId: string,
  data: { name?: string; gender?: string; bio?: string },
  currentPassword: string,
  newPassword?: string,
  profileImage?: string
) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, password: true },
  });

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  if (!user.password) {
    throw new Error("INVALID_PASSWORD");
  }

  const isPasswordValid = await comparePassword(currentPassword, user.password);

  if (!isPasswordValid) {
    throw new Error("INVALID_PASSWORD");
  }

  const hashedPassword = newPassword
    ? await hashPassword(newPassword)
    : undefined;

  return prisma.user.update({
    where: { id: userId },
    data: {
      ...data,
      ...(profileImage && { profileImage }),
      ...(hashedPassword && { password: hashedPassword }),
    },
    select: { id: true, name: true, email: true, gender: true, bio: true, profileImage: true,
    },
  });
};

// ฟังก์ชัน: ดึงรายการผู้ใช้ทั้งหมด
export const getUsers = async (options: {
  limit: number;
  start: number;
  name?: string;
  email?: string;
  status?: UserStatus;
}) => {
  const { limit, start, name, email, status } = options;

  const users = await prisma.user.findMany({
    where: {
      ...(name && { name: { contains: name, mode: "insensitive" } }),
      ...(email && { email: { contains: email, mode: "insensitive" } }),
      ...(status && { status }),
    },
    select: userSelect,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });

  return users.map(formatUser);
};

// ฟังก์ชัน: ดึงข้อมูลผู้ใช้ตาม ID
export const getUserById = async (uid: string) => {
  const user = await prisma.user.findUnique({
    where: { id: uid },
    select: userSelect,
  });

  if (!user) throw new Error("USER_NOT_FOUND");

  return formatUser(user);
};
