import { Prisma } from "@prisma/client";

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
  clubId: true,
  type: true,
  readAt: true,
  createdAt: true,
  club: { select: notificationClubSelect },
} satisfies Prisma.NotificationSelect;
