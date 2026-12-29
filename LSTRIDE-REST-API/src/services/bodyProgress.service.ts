
import { prisma } from "../lib/prisma";
import { bodyProgressSelect, type BodyProgressData } from "../model/bodyProgress.model"
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";

// ฟังก์ชัน: ตรวจสอบและแปลงเดือน
const getMonthRange = (date: string) => {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) throw new Error("INVALID_DATE");

  const [year, month] = date.split("-").map(Number);

  return {
    start: new Date(Date.UTC(year!, month! - 1, 1)),
    end: new Date(Date.UTC(year!, month!, 1))
  };
};

const getUserProgress = async (userId: string, progressId: string) => {
  const progress = await prisma.bodyProgress.findFirst({ where: { id: progressId, userId } });
  if (!progress) throw new Error("BODY_PROGRESS_NOT_FOUND");
  return progress;
};

// ฟังก์ชัน: ดึงข้อมูล BodyProgress ตามเดือน
export const getBodyProgress = async (userId: string, date: string) => {
  const { start, end } = getMonthRange(date);

  return prisma.bodyProgress.findMany({
    where: {
      userId,
      createdAt: { gte: start, lt: end }
    },
    orderBy: { createdAt: "desc" },
    select: bodyProgressSelect
  });
};

// ฟังก์ชัน: สร้างข้อมูล BodyProgress ตามเดือน
export const createBodyProgress = async ( userId: string, date: string, data: BodyProgressData ) => {
  // The current schema timestamps records with createdAt, so date is only
  // validated as the requested month and is not written to the database.
  getMonthRange(date);

  return prisma.bodyProgress.create({
    data: { userId, ...data },
    select: bodyProgressSelect
  });
};

// ฟังก์ชัน: แก้ไขข้อมูล BodyProgress
export const updateBodyProgress = async ( userId: string, bid: string, data: BodyProgressData) => {
  await getUserProgress(userId, bid);

  return prisma.bodyProgress.update({
    where: { id: bid },
    data: omitNoUpdateValues(data),
    select: bodyProgressSelect
  });
};

// ฟังก์ชัน: ลบข้อมูล BodyProgress
export const deleteBodyProgress = async (userId: string, bid: string) => {
  await getUserProgress(userId, bid);

  return prisma.bodyProgress.delete({
    where: { id: bid }
  });
};
