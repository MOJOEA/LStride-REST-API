
import { Request, Response } from "express";
import { joinClub, leaveClub, kickMember, getClubMemberHistory, getClubMembers, inviteMember } from "../services/clubMember.service";
import { getClubChatId } from "../services/chatroom.service";
import { deleteChatMember, createChatMember } from "../services/chatmember.service";
import { deleteFirestoreChatroom, addFirestoreChatroomMember, removeFirestoreChatroomMember } from "../utils/firebase/managefirestore";
import { handleLeaveChatroom, handleJoinChatroom } from "../utils/firebase/subscribeFromTopic";
import { handleClubMemberError } from "../Error/clubMember.error";
import { getPagination } from "../utils/pagination";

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

    return res.status(201).json({ data: member });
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
    const { limit, start } = getPagination(req.query);

    const history = await getClubMemberHistory(
      // @ts-ignore
      clubId, userId, limit, start
    );

    return res.status(200).json({ data: { history, limit, start } });
  } catch (error: any) {
    return handleClubMemberError(res, error, "getClubMemberHistoryController");
  }
};

// ดูรายชื่อสมาชิกคลับ
export const getClubMembersController = async (req: Request, res: Response) => {
  try {
    const members = await getClubMembers(req.params.cid as string);
    return res.status(200).json({ data: members });
  } catch (error: any) {
    return handleClubMemberError(res, error, "getClubMembersController");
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

    return res.status(201).json({ data: notification });
  } catch (error: any) {
    return handleClubMemberError(res, error, "inviteMemberController");
  }
};
