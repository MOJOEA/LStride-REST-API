import { Prisma } from "@prisma/client";

// SelectModel
export const notificationClubSelect = {
  id: true,
  name: true,
  profileImage: true,
} satisfies Prisma.ClubSelect;
export const notificationListInclude = {
  club: { select: notificationClubSelect },
} satisfies Prisma.NotificationInclude;
// datatypeModel
export type NotificationListOptions = { uid: string; limit: number; start: number };
// RequiredModel
export type RequiredNotificationFields = { userId: string; type: string };
