import { Prisma } from "@prisma/client";

// SelectModel
export const fcmTokenSelect = { fcmtoken: true } satisfies Prisma.FCMTokenSelect;
export const chatroomMemberTokensSelect = {
  user: { select: { fcmTokens: { select: fcmTokenSelect } } },
} satisfies Prisma.ChatMemberSelect;
// datatypeModel
export type CreateFCMTokenData = { uid: string; fcm: string };
// RequiredModel
export type RequiredFCMTokenFields = { uid: string; fcmtoken: string };
