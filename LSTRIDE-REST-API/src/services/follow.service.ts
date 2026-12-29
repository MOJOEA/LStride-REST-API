
import { prisma } from "../lib/prisma";
import { followerSelect, followingSelect } from "../model/follow.model";

// ฟังก์ชัน: ติดตามผู้ใช้
export const followUser = async (followerId: string, followingId: string) => {
  if (followerId === followingId) throw new Error("CANNOT_FOLLOW_SELF");

  const [targetUser, follower] = await Promise.all([
    prisma.user.findUnique({ where: { id: followingId }, select: { id: true } }),
    prisma.user.findUnique({ where: { id: followerId }, select: { name: true } }),
  ]);
  if (!targetUser) throw new Error("USER_NOT_FOUND");
  if (!follower) throw new Error("USER_NOT_FOUND");

  const existingFollow = await prisma.follow.findUnique({ where: { followerId_followingId: { followerId, followingId } },});
  if (existingFollow) throw new Error("ALREADY_FOLLOWING");

  const result = await prisma.$transaction(async (tx) => {
    const follow = await tx.follow.create({
      data: { followerId, followingId },
    });

    return { follow };
  });

  return { ...result, followerName: follower.name };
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
    select: followerSelect,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });

  return follows;
};

// ฟังก์ชัน: ดึงรายชื่อผู้ที่กำลังติดตาม
export const getFollowing = async (uid: string, limit: number, start: number) => {
  const follows = await prisma.follow.findMany({
    where: { followerId: uid },
    select: followingSelect,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });

  return follows;
};
