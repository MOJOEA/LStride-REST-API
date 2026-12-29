import { Response } from "express";

// ฟังก์ชัน: จัดการ Error ของ ClubMember
export const handleClubMemberError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "CLUB_NOT_FOUND") return res.status(404).json({ message: "Club not found" });
    if (error.message === "CLUB_FULL") return res.status(409).json({ message: "Club is full" });
    if (error.message === "CLUB_NOT_OPEN") return res.status(403).json({ message: "This club is not open for joining" });
    if (error.message === "ALREADY_MEMBER") return res.status(409).json({ message: "You are already a member of this club" });
    if (error.message === "NOT_MEMBER") return res.status(404).json({ message: "You are not a member of this club" });
    if (error.message === "OWNER_CANNOT_LEAVE") return res.status(403).json({ message: "Club owner must delete the club instead of leaving it" });
    if (error.message === "OWNER_ONLY") return res.status(403).json({ message: "Only the club owner can kick members" });
    if (error.message === "OWNER_CANNOT_KICK_SELF") return res.status(403).json({ message: "Club owner cannot kick themselves" });
    if (error.message === "USER_NOT_FOUND") return res.status(404).json({ message: "User not found" });
    if (error.message === "CANNOT_INVITE_SELF") return res.status(400).json({ message: "You cannot invite yourself" });
    if (error.message === "INVITATION_ALREADY_SENT") return res.status(409).json({ message: "An invitation has already been sent to this user" });
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};
