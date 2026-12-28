import { Prisma, type Chatroom } from "@prisma/client";

// SelectModel
export const chatroomIdSelect = { id: true } satisfies Prisma.ChatroomSelect;
export const chatroomListSelect = {
  id: true,
  type: true,
  lastMessage: true,
  updatedAt: true,
  members: {
    select: {
      uid: true,
      user: { select: { 
        id: true, 
        name: true, 
        profileImage: true 
    }},},
  },
  club: { select: { id: true, name: true, profileImage: true } },
} satisfies Prisma.ChatroomSelect;
export const chatroomMemberIdsSelect = { chatId: true } satisfies Prisma.ChatMemberSelect;
export const chatroomFollowingIdsSelect = { followingId: true } satisfies Prisma.FollowSelect;

// datatypeModel
export type GetChatroomsArgs = [uid: string, limit: number, start: number, name?: string];
export type ChatroomListItem = {
  name: string;
  profileImage: string | null;
  chatroom: Pick<
    Chatroom,
    "id" | "type" | "targetId1" | "targetId2" | "clubId" | "lastMessage" | "createdAt" | "updatedAt"
  >;
};
