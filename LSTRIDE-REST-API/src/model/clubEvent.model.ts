import { Prisma } from "@prisma/client";

// SelectModel
export const clubEventCreatorSelect = { creatorId: true } as const;
export const clubEventClubIdSelect = { id: true } satisfies Prisma.ClubSelect;
export const clubEventListSelect = {
  id: true,
  creatorId: true,
  clubId: true,
  title: true,
  description: true,
  scheduledAt: true,
  createdAt: true,
} satisfies Prisma.ClubEventsSelect;
export const clubEventPermissionInclude = {
  club: { select: clubEventCreatorSelect },
} satisfies Prisma.ClubEventsInclude;
// datatypeModel
export type CreateClubEventData = {
  title: string;
  description: string;
  scheduledAt: string;
};
export type UpdateClubEventData = {
  title?: string;
  description?: string;
  scheduledAt?: string;
};
export type ClubEventPermissionRecord = {
  creatorId: string;
  clubId: string;
  club: { creatorId: string };
};
