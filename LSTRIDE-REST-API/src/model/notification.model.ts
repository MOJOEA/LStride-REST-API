import { Prisma, type NotificationType } from "@prisma/client";
import { userSummarySelect } from "./user.model";

export type CreateNotificationInput = {
  receiverId: string;
  type: NotificationType;
  title: string;
  clubId?: string;
  userId?: string;
};

// SelectModel
export const notificationClubSelect = {
  id: true,
  name: true,
  profileImage: true,
} satisfies Prisma.ClubSelect;

export const notificationListSelect = {
  id: true,
  receiverId: true,
  userId: true,
  clubId: true, // @ts-ignore
  eventId: true,
  templateId: true,
  type: true,
  title: true,
  createdAt: true,
  club: { select: notificationClubSelect },
  user: { select: userSummarySelect }
} satisfies Prisma.NotificationSelect;

export type NotificationHistoryItem = Prisma.NotificationGetPayload<{ select: typeof notificationListSelect }>;
export type NotificationHistoryCursor = Pick<NotificationHistoryItem, "createdAt" | "id" | "type">;
