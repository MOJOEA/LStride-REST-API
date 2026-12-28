import { userSummarySelect } from "./user.model";

// SelectModel
export const clubMemberHistorySelect = {
  id: true,
  clubId: true,
  action: true,
  createdAt: true,
  user: { select: userSummarySelect },
} as const;
