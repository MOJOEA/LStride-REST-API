import { prisma } from "../lib/prisma";

// ฟังก์ชัน: ดึง Chat ID ทั้งหมดของผู้ใช้
export const getUserChatIds = async (uid: string) => {
  const chatMembers = await prisma.chatMember.findMany({
    where: { uid },
    select: { chatId: true }
  });
  return chatMembers.map((chat) => chat.chatId);
};

// ฟังก์ชัน: ค้นหาห้องแชทเดี่ยวด้วย ID ของผู้ใช้ทั้งสองคน (ค้นหาอย่างเดียว ไม่สร้างใหม่)
export const getPrivateChatId = async (tid1: string, tid2: string) => {
  const [targetId1, targetId2] = [tid1, tid2].sort() as [string, string];

  const chat = await prisma.chatroom.findUnique({
    where: { targetId1_targetId2: { targetId1, targetId2 }},
    select: { id: true }
  });

  return chat ? chat.id : null;
};

// ฟังก์ชัน: ค้นหาห้องแชทของคลับด้วย Club ID
export const getClubChatId = async (clubId: string) => {
  const chat = await prisma.chatroom.findUnique({
    where: { clubId },
    select: { id: true }
  });
  return chat ? chat.id : null;
};

// ฟังก์ชัน: สร้างหรือค้นหาห้องแชทเดี่ยว
export const getOrCreatePrivateChat = async (tid1: string, tid2: string) => {
  const [targetId1, targetId2] = [tid1, tid2].sort() as [string, string];
  const chat = await prisma.chatroom.upsert({
    where: {
      targetId1_targetId2: { targetId1, targetId2 }
    },
    update: {},
    create: {
      type: "single", targetId1, targetId2,
      members: {
        createMany: {
          data: [ { uid: tid1 },{ uid: tid2 }
          ]
        }
      }
    },
    select: { id: true }
  });

  return chat.id;
};

// ฟังก์ชัน: สร้างหรือค้นหาห้องแชทคลับ
export const getOrCreateClubChat = async (clubId: string, ownerId: string) => {
    const chat = await prisma.chatroom.upsert({
    where: { clubId: clubId},
    update: {},
    create: {
      type: "group", clubId: clubId,
      members: {
        create: { uid: ownerId }
      }
    },
    select: { id: true }
  });

  return chat.id;
};



// ฟังก์ชัน: ดึงรายการ Chatroom ของผู้ใช้
export const getChatrooms = async (
  uid: string,
  limit: number,
  start: number,
  name?: string
) => {
  const chatrooms = await prisma.chatroom.findMany({
    where: {
      members: {
        some: { uid },
      },
    },
    include: {
      members: {
        select: {
          uid: true,
          user: {
            select: {
              id: true,
              name: true,
              profileImage: true,
            },
          },
        },
      },
      club: {
        select: {
          id: true,
          name: true,
          profileImage: true,
        },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  const otherUserIds = chatrooms
    .filter((chatroom) => chatroom.type === "single")
    .flatMap((chatroom) =>
      chatroom.members
        .filter((member) => member.uid !== uid)
        .map((member) => member.uid)
    );

  const following = await prisma.follow.findMany({
    where: {
      followerId: uid,
      followingId: { in: otherUserIds },
    },
    select: {
      followingId: true,
    },
  });

  const followingIds = new Set(following.map((follow) => follow.followingId));

  // @ts-ignore
  const results = chatrooms.flatMap((chatroom) => {
    if (chatroom.type === "single") {
      const otherMember = chatroom.members.find((member) => member.uid !== uid);

      if (!otherMember) return [];

      if (!followingIds.has(otherMember.uid) && chatroom.lastMessage === null) {
        return [];
      }

      return [{
        name: otherMember.user.name,
        profileImage: otherMember.user.profileImage,
        chatroom: {
          id: chatroom.id,
          type: chatroom.type,
          targetId1: chatroom.targetId1,
          targetId2: chatroom.targetId2,
          clubId: chatroom.clubId,
          lastMessage: chatroom.lastMessage,
          createdAt: chatroom.createdAt,
          updatedAt: chatroom.updatedAt,
        },
      }];
    }

    if (!chatroom.club) return [];

    return [{
      name: chatroom.club.name,
      profileImage: chatroom.club.profileImage,
      chatroom: {
        id: chatroom.id,
        type: chatroom.type,
        targetId1: chatroom.targetId1,
        targetId2: chatroom.targetId2,
        clubId: chatroom.clubId,
        lastMessage: chatroom.lastMessage,
        createdAt: chatroom.createdAt,
        updatedAt: chatroom.updatedAt,
      },
    }];
  });

  const filtered = name
    ? results.filter((item) =>
      // @ts-ignore
        item.name.toLowerCase().includes(name.toLowerCase())
      )
    : results;

  return filtered.slice(start, start + limit);
};
