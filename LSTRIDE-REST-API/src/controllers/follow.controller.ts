
import { Request, Response } from "express";
import { handleFollowError } from "../Error/follow.controller.error";
import { getFollowers, getFollowing, followUser, unfollowUser } from "../services/follow.service";
import { getOrCreatePrivateChat, getPrivateChatId } from "../services/chatroom.service";
import { handleJoinChatroom, handleLeaveChatroom } from "../utils/firebase/subscribeFromTopic";
import { createSingleChatroom } from "../utils/firebase/managefirestore";

// ฟังก์ชัน: ติดตามผู้ใช้
export const followUserController = async (req: Request, res: Response) => {
  try {
    const followerId = req.user!.id;
    const followingId = req.params.uid as string;

    const [, chatId] = await Promise.all([
      followUser(followerId, followingId),
      getOrCreatePrivateChat(followerId, followingId),
    ]);

    await Promise.all([
      createSingleChatroom(chatId, followerId, followingId),
      handleJoinChatroom(followerId, chatId),
      handleJoinChatroom(followingId, chatId),
    ]);

    return res.status(201).json({ message: "Followed successfully" });
  } catch (error) {
    return handleFollowError(res, error, "followUserController");
  }
};

// ฟังก์ชัน: ยกเลิกการติดตาม (เก็บห้องแชทไว้เหมือนเดิม แต่ปิดการแจ้งเตือนฝั่งคนกดเลิกติดตาม)
export const unfollowUserController = async (req: Request, res: Response) => {
  try {
    const followerId = req.user!.id;
    const followingId = req.params.uid as string;

    const [_, chatId] = await Promise.all([
      unfollowUser(followerId, followingId),
      getPrivateChatId(followerId, followingId),
    ]);

    if (chatId) {
      await handleLeaveChatroom(followerId, chatId);
    }

    return res.status(200).json({ message: "Unfollowed successfully" });
  } catch (error) {
    return handleFollowError(res, error, "unfollowUserController");
  }
};

// ฟังก์ชัน: ดึงรายชื่อผู้ติดตาม
export const getFollowersController = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    await getFollowers(uid as string, limit, start);

    return res.status(200).json({ message: "Followers retrieved successfully" });
  } catch (error) {
    return handleFollowError(res, error, "getFollowersController");
  }
};

// ฟังก์ชัน: ดึงรายชื่อผู้ที่กำลังติดตาม
export const getFollowingController = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    await getFollowing(uid as string, limit, start);

    return res.status(200).json({ message: "Following users retrieved successfully" });
  } catch (error) {
    return handleFollowError(res, error, "getFollowingController");
  }
};
