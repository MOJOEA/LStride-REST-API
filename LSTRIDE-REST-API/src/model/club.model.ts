import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const clubCreatorSelect = { id: true, name: true, profileImage: true } as const;
export const clubOwnerSelect = { creatorId: true } satisfies Prisma.ClubSelect;
export const clubMemberIdSelect = { id: true } satisfies Prisma.ClubMemberSelect;

export const clubSummarySelect = {
  id: true,
  creatorId: true,
  name: true,
  description: true,
  profileImage: true,
  _count: { select: { members: true } },
} satisfies Prisma.ClubSelect;

export const clubSelect = {
  id: true,
  creatorId: true,
  name: true,
  description: true,
  bannerImage: true,
  profileImage: true,
  joinPolicy: true,
  creator: { select: userSummarySelect },
  _count: { select: { members: true } },
  activities: { orderBy: { scheduledAt: "asc" } },
} satisfies Prisma.ClubSelect;

// datatypeModel
export type CreateClubData = {
  name: string;
  description?: string;
  joinPolicy?: "OPEN" | "INVITE_ONLY";
  profileImage?: string;
  bannerImage?: string;
};
export type UpdateClubData = {
  name?: string | null;
  description?: string | null;
  joinPolicy?: "OPEN" | "INVITE_ONLY" | null;
  profileImage?: string | null;
  bannerImage?: string | null;
};
// RequiredModel
export type RequiredClubFields = { name: string };
