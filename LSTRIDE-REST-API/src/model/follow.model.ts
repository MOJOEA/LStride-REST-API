import { Prisma } from "@prisma/client";
import { userProfileSelect } from "./user.model";
// SelectModel
export { userProfileSelect as followUserSelect };
export const followerSelect = { follower: { select: userProfileSelect } } as const;
export const followingSelect = { following: { select: userProfileSelect } } as const;
export type FollowUserPayload = Prisma.UserGetPayload<{ select: typeof userProfileSelect }>;
// datatypeModel
export type CreateFollowData = { followerId: string; followingId: string };
// RequiredModel
export type RequiredFollowFields = { followerId: string; followingId: string };
