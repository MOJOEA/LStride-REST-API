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

export async function* getFollowerFCMTokenBatches(uid: string, batchSize = 500) {
  let cursorId: string | undefined;

  while (true) {
    const tokens = await prisma.fCMToken.findMany({
      where: { user: { following: { some: { followingId: uid } } } },
      select: { id: true, fcmtoken: true },
      orderBy: { id: "asc" },
      take: batchSize,
      ...(cursorId ? { cursor: { id: cursorId }, skip: 1 } : {}),
    });
    if (tokens.length === 0) return;

    yield tokens.map(({ fcmtoken }) => fcmtoken);
    cursorId = tokens[tokens.length - 1]!.id;
  }
}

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
