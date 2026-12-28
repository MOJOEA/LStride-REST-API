import { Prisma } from "@prisma/client";

// SelectModel
export const clubEventCreatorSelect = { creatorId: true } as const;
export const clubEventClubIdSelect = { id: true } satisfies Prisma.ClubSelect;
export const clubEventListSelect = {
  id: true,
  creatorId: true,
  clubId: true,
  description: true,
  scheduledAt: true,
  createdAt: true,
} satisfies Prisma.ClubActivitySelect;
export const clubEventPermissionInclude = {
  club: { select: clubEventCreatorSelect },
} satisfies Prisma.ClubActivityInclude;
// datatypeModel
export type CreateClubEventData = {
  description: string;
  scheduledAt: string;
};
export type UpdateClubEventData = {
  description?: string;
  scheduledAt?: string;
};
export type ClubEventPermissionRecord = {
  creatorId: string;
  clubId: string;
  club: { creatorId: string };
};
