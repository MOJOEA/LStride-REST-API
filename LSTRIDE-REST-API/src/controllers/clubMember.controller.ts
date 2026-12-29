
import { Request, Response } from "express";
import { joinClub, leaveClub, kickMember, getClubMemberHistory, getClubMembers } from "../services/clubMember.service";
import { createClubInvitationNotification, inviteMember } from "../services/notification.service";
import { getClubChatId } from "../services/chatroom.service";
import { deleteChatMember, createChatMember } from "../services/chatmember.service";
import { addFirestoreChatroomMember, removeFirestoreChatroomMember } from "../utils/firebase/managefirestore";
import { handleLeaveChatroom, handleJoinChatroom } from "../utils/firebase/subscribeFromTopic";
import { handleClubMemberError } from "../Error/clubMember.error";
import { getPagination } from "../utils/pagination";
import { sendClubInvitationNotification } from "../utils/firebase/notification";
import { prisma } from "../lib/prisma";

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
  } catch (error) {
    return handleClubMemberError(res, error, "joinClubController");
  }
};


// ออกจากคลับ
export const leaveClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const clubId = req.params.clubId as string;

    await leaveClub(clubId, userId);
    const chatId = await getClubChatId(clubId);

    if (chatId) {
      await Promise.all([
        deleteChatMember(chatId, userId),
        removeFirestoreChatroomMember(chatId, userId),
        handleLeaveChatroom(userId, chatId)
      ]);
    }

    return res.status(200).json({
      message: "Left club successfully",
    });
  } catch (error) {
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

    if (chatId) {
      await Promise.all([
        deleteChatMember(chatId, targetUserId),
        removeFirestoreChatroomMember(chatId, targetUserId),
        handleLeaveChatroom(targetUserId, chatId)
      ]);
    }

    return res.status(200).json({ message: "Member kicked successfully" });
  } catch (error) {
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
  } catch (error) {
    return handleClubMemberError(res, error, "getClubMemberHistoryController");
  }
};

// ดูรายชื่อสมาชิกคลับ
export const getClubMembersController = async (req: Request, res: Response) => {
  try {
    const members = await getClubMembers(req.params.cid as string);
    return res.status(200).json({ data: members });
  } catch (error) {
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
    await inviteMember(clubId as string, inviterId, userId);
    const [inviter, club] = await Promise.all([
      prisma.user.findUnique({ where: { id: inviterId }, select: { name: true } }),
      prisma.club.findUnique({ where: { id: clubId as string }, select: { name: true } }),
    ]);
    if (!inviter) throw new Error("USER_NOT_FOUND");
    if (!club) throw new Error("CLUB_NOT_FOUND");

    const [notification] = await Promise.all([
      createClubInvitationNotification(userId, inviterId, inviter.name, clubId as string, club.name,),
      sendClubInvitationNotification(userId, inviter.name, clubId as string, club.name),
    ]);
    
    return res.status(201).json({ data: notification });
  } catch (error) {
    return handleClubMemberError(res, error, "inviteMemberController");
  }
};
