
import { prisma } from "../lib/prisma";
import { reportListSelect, type CreateReportArgs } from "../model/report.model";
import type { ReportStatus, ReportType } from "@prisma/client";

// ฟังก์ชัน: ดึงรายการ Report ทั้งหมด
export const getReports = async (limit: number, start: number, status?: ReportStatus, type?: ReportType) => {
  return prisma.report.findMany({
    where: { ...(status && { status }), ...(type && { type }) },
    select: reportListSelect,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });
};

// ฟังก์ชัน: สร้าง Report
export const createReport = async (...[reporterId, postId, reason, type]: CreateReportArgs) => {
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) throw new Error("POST_NOT_FOUND");

  return prisma.report.create({
    data: { reporterId, postId, reason, ...(type ? { type } : {}) },
  });
};

// ฟังก์ชัน: ลบ Report
export const deleteReport = async (reporterId: string, postId: string) => {
  const report = await prisma.report.findFirst({ where: { reporterId, postId } });
  if (!report) throw new Error("REPORT_NOT_FOUND");

  return prisma.report.delete({ where: { id: report.id } });
};
