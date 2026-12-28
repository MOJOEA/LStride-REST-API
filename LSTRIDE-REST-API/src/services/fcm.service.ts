import { prisma } from "../lib/prisma";
import { chatroomMemberTokensSelect, fcmTokenSelect } from "../model/fcm.model";

// ฟังก์ชัน: ดึง FCM Token ทั้งหมดของผู้ใช้
export const getFCMTokens = async (uid: string): Promise<string[]> => {
  const tokens = await prisma.fCMToken.findMany({
    where: { uid },
    select: fcmTokenSelect
  });
  return tokens.map((token) => token.fcmtoken);
};

// ฟังก์ชัน: ดึง FCM Token ของผู้ใช้ทุกคนที่ติดตาม UID ที่กำหนด
export const getFollowerFCMTokens = async (uid: string): Promise<string[]> => {
  const tokens = await prisma.fCMToken.findMany({
    where: { user: { followers: { some: { followingId: uid } } } },
    select: fcmTokenSelect,
  });

  return tokens.map(({ fcmtoken }) => fcmtoken);
};

// ฟังก์ชัน: ดึง FCM Token ของสมาชิกทุกคนในห้องแชท
export const getChatroomMemberTokens = async (chatId: string): Promise<string[]> => {
  const members = await prisma.chatMember.findMany({
    where: { chatId },
    select: chatroomMemberTokensSelect,
  });
  return members.flatMap((m) => m.user.fcmTokens.map((t) => t.fcmtoken));
};


// ฟังก์ชัน: เพิ่ม FCM Token หากยังไม่มี
export const addFCMToken = async (uid: string, fcm: string) => {
  return prisma.fCMToken.upsert({
    where: { fcmtoken: fcm },
    update: {},
    create: { uid, fcmtoken: fcm }
  });
};

// ฟังก์ชัน: ลบ FCM Token
export const deleteFCMToken = async (fcm: string) => {
  return prisma.fCMToken.deleteMany({
    where: { fcmtoken: fcm }
  });
};
