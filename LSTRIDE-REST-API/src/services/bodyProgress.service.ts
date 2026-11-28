
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import {bodyProgressSelect, datatype } from "../model/bodyProgress.model"

// ฟังก์ชัน: ตรวจสอบและแปลงเดือน
const getMonthRange = (date: string) => {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) throw new Error("INVALID_DATE");

  const [year, month] = date.split("-").map(Number);

  return {
    start: new Date(Date.UTC(year!, month! - 1, 1)),
    end: new Date(Date.UTC(year!, month!, 1))
  };
};

// ฟังก์ชัน: ตรวจสอบวันที่บันทึก
const validateRecordedAt = (recordedAt: Date, date: string) => {
  const { start, end } = getMonthRange(date);

  if (isNaN(recordedAt.getTime()) || recordedAt < start || recordedAt >= end) {
    throw new Error("INVALID_RECORDED_AT");
  }
};

// ฟังก์ชัน: ดึงข้อมูล BodyProgress ตามเดือน
export const getBodyProgress = async (userId: string, date: string) => {
  const { start, end } = getMonthRange(date);

  return prisma.bodyProgress.findMany({
    where: {
      userId,
      recordedAt: {
        gte: start,
        lt: end
      }
    },
    orderBy: { recordedAt: "desc" },
    select: bodyProgressSelect
  });
};

// ฟังก์ชัน: สร้างข้อมูล BodyProgress ตามเดือน
export const createBodyProgress = async ( userId: string, date: string, data: datatype ) => {
  const { start } = getMonthRange(date);
  const recordedAt = data.recordedAt !== undefined ? new Date(data.recordedAt) : start;

  validateRecordedAt(recordedAt, date);

  return prisma.bodyProgress.create({
    data: {
      userId,
      ...(data.weight !== undefined && { weight: data.weight }),
      ...(data.height !== undefined && { height: data.height }),
      ...(data.photo !== undefined && { photo: data.photo }),
      recordedAt
    },
    select: bodyProgressSelect
  });
};

// ฟังก์ชัน: แก้ไขข้อมูล BodyProgress
export const updateBodyProgress = async ( userId: string, bid: string, data: datatype) => {
  const progress = await prisma.bodyProgress.findFirst({
    where: { id: bid, userId }
  });

  if (!progress) throw new Error("BODY_PROGRESS_NOT_FOUND");

  if (data.recordedAt !== undefined) {
    const recordedAt = new Date(data.recordedAt);

    if (isNaN(recordedAt.getTime())) throw new Error("INVALID_RECORDED_AT");

    const date = `${recordedAt.getUTCFullYear()}-${String(recordedAt.getUTCMonth() + 1).padStart(2, "0")}`;
    validateRecordedAt(recordedAt, date);
  }

  return prisma.bodyProgress.update({
    where: { id: bid },
    data: {
      ...(data.weight !== undefined && { weight: data.weight }),
      ...(data.height !== undefined && { height: data.height }),
      ...(data.photo !== undefined && { photo: data.photo }),
      ...(data.recordedAt !== undefined && {
        recordedAt: new Date(data.recordedAt)
      })
    },
    select: bodyProgressSelect
  });
};

// ฟังก์ชัน: ลบข้อมูล BodyProgress
export const deleteBodyProgress = async (userId: string, bid: string) => {
  const progress = await prisma.bodyProgress.findFirst({
    where: { id: bid, userId }
  });

  if (!progress) throw new Error("BODY_PROGRESS_NOT_FOUND");

  return prisma.bodyProgress.delete({
    where: { id: bid }
  });
};
