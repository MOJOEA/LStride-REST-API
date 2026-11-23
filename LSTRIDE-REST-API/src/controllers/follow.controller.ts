
import { Request, Response } from "express";
import { getFollowers, getFollowing, followUser, unfollowUser } from "../services/follow.service";
import { getOrCreatePrivateChat, getPrivateChatId } from "../services/chatroom.service";
import { handleJoinChatroom, handleLeaveChatroom } from "../utils/firebase/subscribeFromTopic";
import { createSingleChatroom } from "../utils/firebase/managefirestore";

// ฟังก์ชัน: ติดตามผู้ใช้
export const followUserController = async (req: Request, res: Response) => {
  try {
    const followerId = req.user!.id;
    const followingId = req.params.uid as string;

    const [result, chatId] = await Promise.all([
      followUser(followerId, followingId),
      getOrCreatePrivateChat(followerId, followingId),
    ]);

    await Promise.all([
      createSingleChatroom(chatId, followerId, followingId),
      handleJoinChatroom(followerId, chatId),
      handleJoinChatroom(followingId, chatId),
    ]);

    return res.status(201).json({ message: "Followed successfully", data: result });
  } catch (error) {
    if (error instanceof Error) {
      switch (error.message) {
        case "CANNOT_FOLLOW_SELF":
          return res.status(400).json({ message: "You cannot follow yourself" });
        case "USER_NOT_FOUND":
          return res.status(404).json({ message: "User not found" });
        case "ALREADY_FOLLOWING":
          return res.status(409).json({ message: "Already following this user" });
      }
    }

    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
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
    console.error(error);
    if (error instanceof Error && error.message === "NOT_FOLLOWING") {
      return res.status(400).json({ message: "You are not following this user" });
    }
    return res.status(500).json({ message: "Failed to unfollow user" });
  }
};

// ฟังก์ชัน: จัดการ Error ของ Follow
const handleFollowError = (res: Response, error: unknown, action: string) => {
  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};

// ฟังก์ชัน: ดึงรายชื่อผู้ติดตาม
export const getFollowersController = async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    const followers = await getFollowers(uid as string, limit, start);

    return res.status(200).json({ success: true, data: followers, });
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

    const following = await getFollowing(uid as string, limit, start);

    return res.status(200).json({ success: true, data: following, });
  } catch (error) {
    return handleFollowError(res, error, "getFollowingController");
  }
};
