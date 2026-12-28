
import { ClubMemberHistoryAction } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { clubMemberHistorySelect } from "../model/clubMember.model";
import { clubOwnerSelect } from "../model/club.model";
import { userSummarySelect } from "../model/user.model";

const MAX_MEMBERS = 100;

// ตรวจสอบคลับและจำนวนสมาชิก
const checkClub = async (tx: any, clubId: string) => {
  const club = await tx.club.findUnique({ where: { id: clubId } });
  if (!club) throw new Error("CLUB_NOT_FOUND");
  return club;
};

const checkMemberLimit = async (tx: any, clubId: string) => {
  if (await tx.clubMember.count({ where: { clubId } }) >= MAX_MEMBERS) {
    throw new Error("CLUB_FULL");
  }
};

// ดูรายชื่อสมาชิกคลับ
export const getClubMembers = async (clubId: string) => {
  return prisma.user.findMany({
    where: { clubMembers: { some: { clubId } } },
    select: userSummarySelect,
  });
};

// สมัครเข้าร่วมคลับ
export const joinClub = async (clubId: string, userId: string) => {
  return prisma.$transaction(async (tx) => {
    const club = await checkClub(tx, clubId);
    if (club.joinPolicy !== "OPEN") throw new Error("CLUB_NOT_OPEN");

    const existingMember = await tx.clubMember.findUnique({
      where: { userId_clubId: { userId, clubId } },
    });
    if (existingMember) throw new Error("ALREADY_MEMBER");

    await checkMemberLimit(tx, clubId);

    const member = await tx.clubMember.create({ data: { clubId, userId } });
    await tx.clubMemberHistory.create({
      data: { clubId, userId, action: ClubMemberHistoryAction.JOIN },
    });

    return member;
  });
};

// ออกจากคลับหรือยุบคลับ
export const leaveClub = async (clubId: string, userId: string) => {
  return prisma.$transaction(async (tx) => {
    const club = await checkClub(tx, clubId);

    if (club.creatorId === userId) {
      await tx.club.delete({ where: { id: clubId } });
      return { deleted: true, clubId };
    }

    const member = await tx.clubMember.findUnique({
      where: { userId_clubId: { userId, clubId } },
    });
    if (!member) throw new Error("NOT_MEMBER");

    await tx.clubMember.delete({ where: { userId_clubId: { userId, clubId } } });
    await tx.clubMemberHistory.create({
      data: { clubId, userId, action: ClubMemberHistoryAction.LEAVE },
    });

    return { deleted: false, clubId, userId };
  });
};

// นำสมาชิกออกจากคลับ
export const kickMember = async (ownerId: string, targetUserId: string, clubId: string) => {
  return prisma.$transaction(async (tx) => {
    const club = await checkClub(tx, clubId);

    if (ownerId === targetUserId) throw new Error("OWNER_CANNOT_KICK_SELF");
    if (club.creatorId !== ownerId) throw new Error("OWNER_ONLY");

    const member = await tx.clubMember.findUnique({
      where: { userId_clubId: { userId: targetUserId, clubId } },
    });
    if (!member) throw new Error("NOT_MEMBER");

    await tx.clubMember.delete({ where: { userId_clubId: { userId: targetUserId, clubId } },});
    await tx.clubMemberHistory.create({ data: { clubId, userId: targetUserId, action: ClubMemberHistoryAction.LEAVE },});

    return { clubId, ownerId, userId: targetUserId };
  });
};

// ดูประวัติสมาชิกคลับ
export const getClubMemberHistory = async (clubId: string, userId: string, limit: number, start: number) => {
  const club = await prisma.club.findUnique({ where: { id: clubId }, select: clubOwnerSelect });
  if (!club) throw new Error("CLUB_NOT_FOUND");
  if (club.creatorId !== userId) throw new Error("OWNER_ONLY");

  return prisma.clubMemberHistory.findMany({
    where: { clubId },
    orderBy: { createdAt: "desc" },
    skip: start,
    take: limit,
    select: clubMemberHistorySelect,
  });
};

// เชิญสมาชิกเข้าคลับ
export const inviteMember = async (clubId: string, inviterId: string, targetUserId: string) => {
  return prisma.$transaction(async (tx) => {
    const club = await checkClub(tx, clubId);

    const inviter = await tx.clubMember.findUnique({
      where: { userId_clubId: { userId: inviterId, clubId } },
    });
    if (!inviter && club.creatorId !== inviterId) throw new Error("NOT_MEMBER");
    if (inviterId === targetUserId) throw new Error("CANNOT_INVITE_SELF");

    if (!(await tx.user.findUnique({ where: { id: targetUserId } }))) {
      throw new Error("USER_NOT_FOUND");
    }

    const existingMember = await tx.clubMember.findUnique({
      where: { userId_clubId: { userId: targetUserId, clubId } },
    });
    if (existingMember) throw new Error("ALREADY_MEMBER");

    await checkMemberLimit(tx, clubId);

    const existingInvitation = await tx.notification.findFirst({
      where: { receiverId: targetUserId, clubId, type: "CLUB_INVITATION", readAt: null },
    });
    if (existingInvitation) throw new Error("INVITATION_ALREADY_SENT");

    return tx.notification.create({
      data: {
        receiverId: targetUserId,
        clubId,
        userId: inviterId,
        type: "CLUB_INVITATION",
        data: { clubId, inviterId },
      },
    });
  });
};
