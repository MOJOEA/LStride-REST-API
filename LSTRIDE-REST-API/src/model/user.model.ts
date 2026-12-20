import { Prisma, UserStatus } from "@prisma/client";

// SelectModel
export const userSummarySelect = {
  id: true,
  name: true,
  email: true,
  profileImage: true,
} satisfies Prisma.UserSelect;
export const userMeSelect = {
  id: true,
  name: true,
  profileImage: true,
} satisfies Prisma.UserSelect;
export const userFollowIdSelect = { id: true } satisfies Prisma.FollowSelect;

export const userProfileSelect = {
  id: true,
  name: true,
  gender: true,
  email: true,
  bio: true,
  profileImage: true,
  _count: { select: { following: true, followers: true } },
} satisfies Prisma.UserSelect;

export const formatUser = (user: UserProfilePayload) => ({
  id: user.id,
  name: user.name,
  gender: user.gender,
  email: user.email,
  bio: user.bio,
  profileImage: user.profileImage,
  followingCount: user._count.following,
  followerCount: user._count.followers,
});

export type UserProfilePayload = Prisma.UserGetPayload<{ select: typeof userProfileSelect }>;
export const userPasswordSelect = { id: true, password: true } satisfies Prisma.UserSelect;
export const updatedUserProfileSelect = {
  id: true,
  name: true,
  email: true,
  gender: true,
  bio: true,
  profileImage: true,
} satisfies Prisma.UserSelect;

// datatypeModel
export type UserListOptions = {
  limit: number;
  start: number;
  name?: string;
  email?: string;
  status?: UserStatus;
};
export type UpdateProfileData = {
  name?: string;
  gender?: string;
  bio?: string;
};

