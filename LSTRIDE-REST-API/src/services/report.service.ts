
import { prisma } from "../lib/prisma";

// ฟังก์ชัน: ดึงรายการ Report ทั้งหมด
export const getReports = async (limit: number, start: number) => {
  return prisma.report.findMany({
    include: {
      reporter: {
        select: {
          id: true,
          name: true,
          profileImage: true,
        },
      },
      post: {
        select: {
          id: true,
          title: true,
          content: true,
          images: true,
          creator: {
            select: {
              id: true,
              name: true,
              profileImage: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip: start,
  });
};

// ฟังก์ชัน: สร้าง Report
export const createReport = async (reporterId: string, postId: string, reason: string) => {
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) throw new Error("POST_NOT_FOUND");

  return prisma.report.create({
    data: {
      reporterId,
      postId,
      reason,
    },
  });
};

// ฟังก์ชัน: ลบ Report
export const deleteReport = async (rid: string) => {
  const report = await prisma.report.findUnique({ where: { id: rid } });
  if (!report) throw new Error("REPORT_NOT_FOUND");

  return prisma.report.delete({ where: { id: rid } });
};
