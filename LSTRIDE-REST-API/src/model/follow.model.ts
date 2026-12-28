import { userSummarySelect } from "./user.model";
// SelectModel
export const followerSelect = { follower: { select: userSummarySelect } } as const;
export const followingSelect = { following: { select: userSummarySelect } } as const;
