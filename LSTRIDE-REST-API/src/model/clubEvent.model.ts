import { Prisma } from "@prisma/client";

// SelectModel
export const clubEventCreatorSelect = { creatorId: true } as const;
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
// RequiredModel
export type RequiredClubEventFields = {
  description: string;
  scheduledAt: string;
};
export type ClubEventPermissionRecord = {
  creatorId: string;
  clubId: string;
  club: { creatorId: string };
};
