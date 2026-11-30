import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const reportListInclude = {
  reporter: { select: { id: true, name: true, profileImage: true } },
  post: {
    select: {
      id: true,
      title: true,
      content: true,
      images: true,
      creator: { select: userSummarySelect },
    },
  },
} satisfies Prisma.ReportInclude;
// datatypeModel
export type CreateReportArgs = [reporterId: string, postId: string, reason: string];
// RequiredModel
export type RequiredReportFields = { reporterId: string; postId: string; reason: string };
