// SelectModel
export const clubMemberHistorySelect = {
  id: true,
  clubId: true,
  userId: true,
  action: true,
  createdAt: true,
} as const;
// datatypeModel
export type InviteClubMemberData = { clubId: string; inviterId: string; inviteeId: string };
// RequiredModel
export type RequiredClubMemberFields = { clubId: string; userId: string };
