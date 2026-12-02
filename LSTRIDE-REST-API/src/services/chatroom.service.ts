import { prisma } from "../lib/prisma";
import { chatroomIdSelect, chatroomListInclude, chatroomMemberIdsSelect, chatroomFollowingIdsSelect,
  type ClubChatArgs,
  type ChatroomListItem,
  type GetChatroomsArgs,
  type RequiredPrivateChatFields,
} from "../model/chatroom.model";

// ฟังก์ชัน: ดึง Chat ID ทั้งหมดของผู้ใช้
export const getUserChatIds = async (uid: string) => {
  const chatMembers = await prisma.chatMember.findMany({
    where: { uid },
    select: chatroomMemberIdsSelect,
  });
  return chatMembers.map((chat) => chat.chatId);
};

// ฟังก์ชัน: ค้นหาห้องแชทเดี่ยวด้วย ID ของผู้ใช้ทั้งสองคน (ค้นหาอย่างเดียว ไม่สร้างใหม่)
export const getPrivateChatId = async (tid1: string, tid2: string) => {
  const [targetId1, targetId2] = [tid1, tid2].sort() as RequiredPrivateChatFields;

  const chat = await prisma.chatroom.findUnique({
    where: { targetId1_targetId2: { targetId1, targetId2 } },
    select: chatroomIdSelect,
  });

  return chat ? chat.id : null;
};

// ฟังก์ชัน: ค้นหาห้องแชทของคลับด้วย Club ID
export const getClubChatId = async (clubId: string) => {
  const chat = await prisma.chatroom.findUnique({
    where: { clubId },
    select: chatroomIdSelect,
  });
  return chat ? chat.id : null;
};

export const updateChatroomLastMessage = async (chatId: string, lastMessage: string) => {
  return prisma.chatroom.update({
    where: { id: chatId },
    data: { lastMessage },
    select: chatroomIdSelect,
  });
};

// ฟังก์ชัน: สร้างหรือค้นหาห้องแชทเดี่ยว
export const getOrCreatePrivateChat = async (tid1: string, tid2: string) => {
  const [targetId1, targetId2] = [tid1, tid2].sort() as RequiredPrivateChatFields;
  const chat = await prisma.chatroom.upsert({
    where: {
      targetId1_targetId2: { targetId1, targetId2 },
    },
    update: {},
    create: { type: "single", targetId1, targetId2,
      members: {
        createMany: {
          data: [{ uid: tid1 }, { uid: tid2 }],
        },
      },
    },
    select: chatroomIdSelect,
  });

  return chat.id;
};

// ฟังก์ชัน: สร้างหรือค้นหาห้องแชทคลับ
export const getOrCreateClubChat = async (...[clubId, ownerId]: ClubChatArgs) => {
  const chat = await prisma.chatroom.upsert({
    where: { clubId },
    update: {},
    create: {
      type: "group",
      clubId,
      members: { create: { uid: ownerId } },
    },
    select: chatroomIdSelect,
  });

  return chat.id;
};

// ฟังก์ชัน: ดึงรายการ Chatroom ของผู้ใช้
export const getChatrooms = async (...[uid, limit, start, name]: GetChatroomsArgs) => {
  const chatrooms = await prisma.chatroom.findMany({
    where: {
      members: {
        some: { uid },
      },
    },
    include: chatroomListInclude,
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
    select: chatroomFollowingIdsSelect,
  });

  const followingIds = new Set(following.map((follow) => follow.followingId));

  const results: ChatroomListItem[] = chatrooms.flatMap((chatroom) => {
    const chatroomSummary = {
      id: chatroom.id,
      type: chatroom.type,
      targetId1: chatroom.targetId1,
      targetId2: chatroom.targetId2,
      clubId: chatroom.clubId,
      lastMessage: chatroom.lastMessage,
      createdAt: chatroom.createdAt,
      updatedAt: chatroom.updatedAt,
    };

    if (chatroom.type === "single") {
      const otherMember = chatroom.members.find((member) => member.uid !== uid);

      if (!otherMember) return [];

      if (!followingIds.has(otherMember.uid) && chatroom.lastMessage === null) {
        return [];
      }

      return [
        {
          name: otherMember.user.name,
          profileImage: otherMember.user.profileImage,
          chatroom: chatroomSummary,
        },
      ];
    }

    if (!chatroom.club) return [];

    return [
      {
        name: chatroom.club.name,
        profileImage: chatroom.club.profileImage,
        chatroom: chatroomSummary,
      },
    ];
  });

  const filtered = name
    ? results.filter((item) =>
        item.name.toLowerCase().includes(name.toLowerCase())
      )
    : results;

  return filtered.slice(start, start + limit);
};
