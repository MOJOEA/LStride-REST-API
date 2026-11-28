
import { Request, Response } from "express";
import { joinClub, leaveClub, kickMember, getClubMemberHistory, inviteMember } from "../services/clubMember.service";
import { getClubChatId } from "../services/chatroom.service";
import { deleteChatMember, createChatMember } from "../services/chatmember.service";
import { deleteFirestoreChatroom, addFirestoreChatroomMember, removeFirestoreChatroomMember } from "../utils/firebase/managefirestore";
import { handleRemoveAllFromChatroom, handleLeaveChatroom, handleJoinChatroom } from "../utils/firebase/subscribeFromTopic";
import { handleClubMemberError } from "../Error/clubMember.error";

// สมัครเข้าร่วมคลับ
export const joinClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const clubId = req.params.clubId as string;

    const [member, chatId] = await Promise.all([
      joinClub(clubId, userId),
      getClubChatId(clubId)
    ]);

    if (chatId) {
      await Promise.all([
        createChatMember(chatId, userId),
        addFirestoreChatroomMember(chatId, userId),
        handleJoinChatroom(userId, chatId)
      ]);
    }

    return res.status(201).json({ message: "Joined club successfully", data: member });
  } catch (error: any) {
    return handleClubMemberError(res, error, "joinClubController");
  }
};


// ออกจากคลับ
export const leaveClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const clubId = req.params.clubId as string;

    const chatId = await getClubChatId(clubId);
    const result = await leaveClub(clubId, userId);

    if (chatId) {
      if (result.deleted) {
        await Promise.all([
          deleteFirestoreChatroom(chatId),
          handleLeaveChatroom(userId, chatId)
        ]);
      } else {
        // กรณีออกปกติ: ลบตัวเองออกจากห้องแชททั้ง 3 ระบบพร้อมกัน
        await Promise.all([
          deleteChatMember(chatId, userId),
          removeFirestoreChatroomMember(chatId, userId),
          handleLeaveChatroom(userId, chatId)
        ]);
      }
    }

    return res.status(200).json({
      message: result.deleted ? "Club deleted successfully" : "Left club successfully",
    });
  } catch (error: any) {
    return handleClubMemberError(res, error, "leaveClubController");
  }
};


// นำสมาชิกออกจากคลับ
export const kickMemberController = async (req: Request, res: Response) => {
  try {
    const ownerId = req.user!.id;
    const clubId = req.params.clubId as string;
    const { userId: targetUserId } = req.body;

    if (!targetUserId) return res.status(400).json({ message: "userId is required" });

    const [_, chatId] = await Promise.all([
      kickMember(ownerId, targetUserId, clubId),
      getClubChatId(clubId)
    ]);

    // 2. ถอดสิทธิ์ห้องแชทของคนที่โดนเตะ (targetUserId) ออกจากทั้ง 3 ระบบพร้อมกัน
    if (chatId) {
      await Promise.all([
        deleteChatMember(chatId, targetUserId),
        removeFirestoreChatroomMember(chatId, targetUserId),
        handleLeaveChatroom(targetUserId, chatId)
      ]);
    }

    return res.status(200).json({ message: "Member kicked successfully" });
  } catch (error: any) {
    return handleClubMemberError(res, error, "kickMemberController");
  }
};
// ดูประวัติสมาชิกคลับ
export const getClubMemberHistoryController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { clubId } = req.params;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    const history = await getClubMemberHistory(
      // @ts-ignore
      clubId, userId, limit, start
    );

    return res.status(200).json({ data: history, limit, start });
  } catch (error: any) {
    return handleClubMemberError(res, error, "getClubMemberHistoryController");
  }
};

// เชิญสมาชิกเข้าคลับ
export const inviteMemberController = async (req: Request, res: Response) => {
  try {
    const inviterId = req.user!.id;
    const { clubId } = req.params;
    const { userId } = req.body;

    if (!userId) return res.status(400).json({ message: "userId is required" });
    const notification = await inviteMember(clubId as string, inviterId, userId);

    return res.status(201).json({ message: "Club invitation sent successfully", data: notification });
  } catch (error: any) {
    return handleClubMemberError(res, error, "inviteMemberController");
  }
};
