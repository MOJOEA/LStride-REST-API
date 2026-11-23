import { prisma } from "../lib/prisma";

// ฟังก์ชัน: สร้างสมาชิกห้องแชท
export const createChatMember = async (chatId: string, uid: string) => {
  return prisma.chatMember.upsert({
    where: { chatId_uid: { chatId, uid } },
    update: {},
    create: { chatId, uid }
  });
};

// ฟังก์ชัน: ลบสมาชิกห้องแชท
export const deleteChatMember = async (chatId: string, uid: string) => {
  return prisma.chatMember.deleteMany({
    where: { chatId, uid }
  });
};