import { randomUUID } from "crypto";
import { prisma } from "../lib/prisma";

// ฟังก์ชัน: ตรวจสอบเจ้าของคลับ
const checkClubOwner = async (clubId: string, userId: string) => {
  const club = await prisma.club.findUnique({ where: { id: clubId }, select: { creatorId: true } });
  if (!club) throw new Error("Club not found");
  if (club.creatorId !== userId) throw new Error("Forbidden");
};

// ฟังก์ชัน: สร้างคลับ
export const createClub = async (creatorId: string, data: {
  name: string;
  description?: string;
  joinPolicy?: "OPEN" | "INVITE_ONLY";
  profileImage?: string;
  bannerImage?: string;
}) => prisma.$transaction(async (tx) => {
  const club = await tx.club.create({
    // @ts-ignore
    data: { creatorId, name: data.name, description: data.description, joinPolicy: data.joinPolicy ?? "OPEN", profileImage: data.profileImage, bannerImage: data.bannerImage },
  });
  await tx.clubMember.create({ data: { userId: creatorId, clubId: club.id, role: "OWNER" } });
  return club;
});


// ฟังก์ชัน: แก้ไขคลับ
export const updateClub = async ( clubId: string, userId: string,
  data: {
    name?: string | null;
    description?: string | null;
    joinPolicy?: "OPEN" | "INVITE_ONLY" | null;
    profileImage?: string | null;
    bannerImage?: string | null;
  }
) => {
  await checkClubOwner(clubId, userId);

  const updateData = Object.fromEntries(
    Object.entries(data).filter(
      ([, value]) => value !== undefined && value !== null && value !== ""
    )
  );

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
export const getClubs = async (limit: number, start: number, name?: string) => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  return prisma.club.findMany({
    where: name ? { name: { contains: name, mode: "insensitive" } } : undefined,
    skip: start,
    take: limit,
    orderBy: { createdAt: "desc" },
    select: {
      id: true, creatorId: true, name: true, description: true, bannerImage: true, profileImage: true, joinPolicy: true,
      creator: { select: { id: true, name: true, profileImage: true } },
      _count: { select: { members: true } },
      activities: {
        orderBy: { scheduledAt: "asc" },
    },}
  });
};

// ฟังก์ชัน: ดึงรายละเอียดคลับ
export const getClubById = async (clubId: string, userId: string) => {
  const club = await prisma.club.findUnique({
    where: { id: clubId },
    select: {
      id: true, creatorId: true, name: true, description: true, bannerImage: true, profileImage: true, joinPolicy: true,
      creator: { select: { id: true, name: true, profileImage: true } },
      _count: { select: { members: true } },
      activities: {
        orderBy: { scheduledAt: "asc" },
      },
    },
  });

  if (!club) throw new Error("Club not found");

  const isOwner = club.creatorId === userId;
  const member = await prisma.clubMember.findUnique({
    where: { userId_clubId: { userId, clubId } },
    select: { id: true },
  });

  if (isOwner || !!member) return club;
  const { activities, ...clubWithoutActivities } = club;
  return clubWithoutActivities;
};