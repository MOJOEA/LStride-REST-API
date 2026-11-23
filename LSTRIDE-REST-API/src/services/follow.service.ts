
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

const creatorSelect = {
  id: true,
  name: true,
  email: true,
  profileImage: true,
  gender: true,
  bio: true,
  _count: {
    select: {
      following: true,
      followers: true,
    },
  },
} satisfies Prisma.UserSelect;

type CreatorPayload = Prisma.UserGetPayload<{
  select: typeof creatorSelect;
}>;

const formatUser = (user: CreatorPayload) => ({
  id: user.id,
  name: user.name,
  gender: user.gender,
  email: user.email,
  bio: user.bio,
  profileImage: user.profileImage,
  followingCount: user._count.following,
  followerCount: user._count.followers,
});

// ฟังก์ชัน: ติดตามผู้ใช้
export const followUser = async (followerId: string, followingId: string) => {
  if (followerId === followingId) throw new Error("CANNOT_FOLLOW_SELF");

  const sortedIds = [followerId, followingId].sort();
  const targetUser = await prisma.user.findUnique({ where: { id: followingId } });

  if (!targetUser) throw new Error("USER_NOT_FOUND");

  const existingFollow = await prisma.follow.findUnique({
    where: { followerId_followingId: { followerId, followingId } },
  });

  if (existingFollow) throw new Error("ALREADY_FOLLOWING");

  return prisma.$transaction(async (tx) => {
    const follow = await tx.follow.create({
      data: { followerId, followingId },
    });

    const notification = await tx.notification.create({
      data: {
        receiverId: followingId,
        userId: followerId,
        type: "NEW_FOLLOWER",
        data: { followerId },
      },
    });

    return { follow, notification };
  });
};

// ฟังก์ชัน: เลิกติดตามผู้ใช้
export const unfollowUser = async (followerId: string, followingId: string) => {
  const { count } = await prisma.follow.deleteMany({
    where: { followerId, followingId },
  });

  if (!count) throw new Error("NOT_FOLLOWING");
};

// ฟังก์ชัน: ดึงรายชื่อผู้ติดตาม
export const getFollowers = async (uid: string, limit: number, start: number) => {
  const follows = await prisma.follow.findMany({
    where: { followingId: uid },
    select: {
      follower: {
        select: creatorSelect,
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });

  return follows.map((follow) => formatUser(follow.follower));
};

// ฟังก์ชัน: ดึงรายชื่อผู้ที่กำลังติดตาม
export const getFollowing = async (uid: string, limit: number, start: number) => {
  const follows = await prisma.follow.findMany({
    where: { followerId: uid },
    select: {
      following: {
        select: creatorSelect,
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });

  return follows.map((follow) => formatUser(follow.following));
};
