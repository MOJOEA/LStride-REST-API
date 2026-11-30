import { prisma } from "../lib/prisma";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";
import type { CreateClubData, UpdateClubData } from "../model/club.model";
import { clubSelect, clubMemberIdSelect, clubOwnerSelect, clubSummarySelect } from "../model/club.model";

// ฟังก์ชัน: ตรวจสอบเจ้าของคลับ
const checkClubOwner = async (clubId: string, userId: string) => {
  const club = await prisma.club.findUnique({ where: { id: clubId }, select: clubOwnerSelect });
  if (!club) throw new Error("Club not found");
  if (club.creatorId !== userId) throw new Error("Forbidden");
};

// ฟังก์ชัน: สร้างคลับ
export const createClub = async (creatorId: string, data: CreateClubData) => prisma.$transaction(async (tx) => {
  const club = await tx.club.create({
    // @ts-ignore
    data: { creatorId, name: data.name, description: data.description, joinPolicy: data.joinPolicy ?? "OPEN", profileImage: data.profileImage, bannerImage: data.bannerImage },
  });
  await tx.clubMember.create({ data: { userId: creatorId, clubId: club.id, role: "OWNER" } });
  return club;
});


// ฟังก์ชัน: แก้ไขคลับ
export const updateClub = async ( clubId: string, userId: string, data: UpdateClubData) => {
  await checkClubOwner(clubId, userId);

  const updateData = omitNoUpdateValues(data);

  return prisma.club.update({
    where: { id: clubId },
    data: updateData,
  });
};

// ฟังก์ชัน: ลบคลับ
export const deleteClub = async (clubId: string, userId: string) => {
  await checkClubOwner(clubId, userId);
  return prisma.club.delete({ where: { id: clubId } });
};

// ฟังก์ชัน: ดึงรายการคลับ
export const getClubs = async (limit: number, start: number, name?: string, memberUserId?: string) => {
  return prisma.club.findMany({
    where: {
      ...(name ? { name: { contains: name, mode: "insensitive" } } : {}),
      ...(memberUserId ? { members: { some: { userId: memberUserId } } } : {}),
    },
    skip: start,
    take: limit,
    orderBy: { createdAt: "desc" },
    select: clubSummarySelect,
  });
};

// ฟังก์ชัน: ดึงรายละเอียดคลับ
export const getClubById = async (clubId: string, userId: string) => {
  const club = await prisma.club.findUnique({
    where: { id: clubId },
    select: clubSelect,
  });

  if (!club) throw new Error("Club not found");

  const isOwner = club.creatorId === userId;
  const member = await prisma.clubMember.findUnique({
    where: { userId_clubId: { userId, clubId } },
    select: clubMemberIdSelect,
  });

  const memberthis = isOwner ? null : !!member;
  if (isOwner || !!member) return { ...club, memberthis };
  const { activities, ...clubWithoutActivities } = club;
  return { ...clubWithoutActivities, memberthis };
};
