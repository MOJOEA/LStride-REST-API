
import { prisma } from "../lib/prisma";
import { reportListSelect, type CreateReportArgs } from "../model/report.model";

// ฟังก์ชัน: ดึงรายการ Report ทั้งหมด
export const getReports = async (limit: number, start: number) => {
  return prisma.report.findMany({
    select: reportListSelect,
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });
};

// ฟังก์ชัน: สร้าง Report
export const createReport = async (...[reporterId, postId, reason]: CreateReportArgs) => {
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) throw new Error("POST_NOT_FOUND");

  return prisma.report.create({
    data: { reporterId, postId, reason,},
  });
};

// ฟังก์ชัน: ลบ Report
export const deleteReport = async (reporterId: string, postId: string) => {
  const report = await prisma.report.findFirst({ where: { reporterId, postId } });
  if (!report) throw new Error("REPORT_NOT_FOUND");

  return prisma.report.delete({ where: { id: report.id } });
};
