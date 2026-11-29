import { prisma } from "../lib/prisma";
import type { CreateChatMemberArgs } from "../model/chatmember.model";

// ฟังก์ชัน: สร้างสมาชิกห้องแชท
export const createChatMember = async (...[chatId, uid]: CreateChatMemberArgs) => {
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
