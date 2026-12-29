
import { prisma } from "../lib/prisma";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";
import { clubEventPermissionInclude, clubEventClubIdSelect, clubEventListSelect, type CreateClubEventData, type UpdateClubEventData, type ClubEventPermissionRecord } from "../model/clubEvent.model";

// ฟังก์ชัน: ตรวจสอบวันที่กิจกรรม
const validateScheduledAt = (scheduledAt: string) => {
  const date = new Date(scheduledAt);

  if (!scheduledAt || isNaN(date.getTime())) {
    throw new Error("INVALID_SCHEDULED_AT");
  }

  return date;
};

// ฟังก์ชัน: ตรวจสอบสิทธิ์จัดการกิจกรรม
const checkClubEventPermission = async (userId: string, activity: ClubEventPermissionRecord) => {
  if (activity.creatorId === userId || activity.club.creatorId === userId) return;

  const owner = await prisma.clubMember.findFirst({
    where: {
      userId,
      clubId: activity.clubId,
      role: "OWNER"
    }
  });

  if (!owner) throw new Error("FORBIDDEN");
};


// ฟังก์ชัน: ดึงกิจกรรมของ Club
export const getClubEvents = async (clubId: string, limit: number, start: number) => {
  if (!Number.isInteger(limit) || limit < 1 || limit > 100 ||
      !Number.isInteger(start) || start < 0) {
    throw new Error("INVALID_PAGINATION");
  }

  const club = await prisma.club.findUnique({ where: { id: clubId }, select: clubEventClubIdSelect });
  if (!club) throw new Error("CLUB_NOT_FOUND");

  return prisma.clubEvents.findMany({
    where: { clubId },
    orderBy: { scheduledAt: "asc" },
    take: limit,
    skip: start,
    select: clubEventListSelect,
  });
};

// ฟังก์ชัน: สร้างกิจกรรมของ Club
export const createClubEvent = async ( userId: string, clubId: string, data: CreateClubEventData ) => {
  const club = await prisma.club.findUnique({ where: { id: clubId } });
  if (!club) throw new Error("CLUB_NOT_FOUND");

  if (club.creatorId !== userId ) throw new Error("FORBIDDEN");

  return prisma.clubEvents.create({
    data: {
      creatorId: userId,
      clubId,
      title: data.title,
      description: data.description,
      scheduledAt: validateScheduledAt(data.scheduledAt)
    }
  });
};

// ฟังก์ชัน: แก้ไขกิจกรรมของ Club
export const updateClubEvent = async ( userId: string, activityId: string, data: UpdateClubEventData ) => {
  const activity = await prisma.clubEvents.findUnique({
    where: { id: activityId },
    include: clubEventPermissionInclude,
  });

  if (!activity) throw new Error("CLUB_EVENT_NOT_FOUND");

  await checkClubEventPermission(userId, activity);

  const updateData = omitNoUpdateValues({
    title: data.title,
    description: data.description,
    scheduledAt: data.scheduledAt?.trim() ? validateScheduledAt(data.scheduledAt) : undefined,
  });

  return prisma.clubEvents.update({
    where: { id: activityId },
    data: updateData,
  });
}

// ฟังก์ชัน: ลบกิจกรรมของ Club
export const deleteClubEvent = async (userId: string, activityId: string) => {
  const activity = await prisma.clubEvents.findUnique({
    where: { id: activityId },
    include: clubEventPermissionInclude,
  });

  if (!activity) throw new Error("CLUB_EVENT_NOT_FOUND");
  await checkClubEventPermission(userId, activity);

  return prisma.clubEvents.delete({
    where: { id: activityId }
  });
};
