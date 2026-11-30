import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";
// SelectModel
export { userSummarySelect as followUserSelect };
export const followerSelect = { follower: { select: userSummarySelect } } as const;
export const followingSelect = { following: { select: userSummarySelect } } as const;
export type FollowUserPayload = Prisma.UserGetPayload<{ select: typeof userSummarySelect }>;
// RequiredModel
export type RequiredFollowFields = { followerId: string; followingId: string };
