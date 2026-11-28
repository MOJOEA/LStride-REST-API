
import { prisma } from "../lib/prisma";

// ฟังก์ชัน: ค้นหาผู้ใช้ด้วยอีเมล
export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({ where: { email } });
};

// ฟังก์ชัน: ค้นหาผู้ใช้ด้วย Google ID
export const findUserByGoogleId = async (googleId: string) => {
  return prisma.user.findUnique({ where: { googleId } });
};

// ฟังก์ชัน: สร้างผู้ใช้ใหม่
export const createUser = async (data: {
  name: string;
  gender?: string;
  email: string;
  password?: string;
  googleId?: string;
  profileImage?: string | null;
}) => {
  return prisma.user.create({ data });
};
