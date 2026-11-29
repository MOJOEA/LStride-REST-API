
import { prisma } from "../lib/prisma";

// SelectModel
// Authentication reads complete user rows for password and token handling.

// datatypeModel
export type CreateAuthUserData = {
  name: string;
  gender?: string;
  email: string;
  password?: string;
  googleId?: string;
  profileImage?: string | null;
};

// RequiredModel
export type RequiredAuthUserFields = {
  name: string;
  email: string;
};

// ฟังก์ชัน: ค้นหาผู้ใช้ด้วยอีเมล
export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

// ฟังก์ชัน: ค้นหาผู้ใช้ด้วย Google ID
export const findUserByGoogleId = async (googleId: string) => {
  return prisma.user.findUnique({ where: { googleId } });
};

// ฟังก์ชัน: สร้างผู้ใช้ใหม่
export const createUser = async (data: CreateAuthUserData) => {
  return prisma.user.create({ data });
};
