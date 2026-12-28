import { Prisma } from "@prisma/client";
import { userSummarySelect } from "./user.model";

// SelectModel
export const reportListSelect = {
  id: true,
  reporterId: true,
  postId: true,
  reason: true,
  type: true,
  status: true,
  createdAt: true,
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
} satisfies Prisma.ReportSelect;
// datatypeModel
export type CreateReportArgs = [reporterId: string, postId: string, reason: string, type?: import("@prisma/client").ReportType];
