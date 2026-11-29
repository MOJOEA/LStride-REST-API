import { Prisma } from "@prisma/client";

// SelectModel
export const reportListInclude = {
  reporter: { select: { id: true, name: true, profileImage: true } },
  post: {
    select: {
      id: true,
      title: true,
      content: true,
      images: true,
      creator: { select: { id: true, name: true, profileImage: true } },
    },
  },
} satisfies Prisma.ReportInclude;
// datatypeModel
export type CreateReportData = { reporterId: string; postId: string; reason: string };
export type CreateReportArgs = [reporterId: string, postId: string, reason: string];
// RequiredModel
export type RequiredReportFields = { reporterId: string; postId: string; reason: string };
