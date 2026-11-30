
import { Request, Response } from "express";
import { handleClubError } from "../Error/club.controller.error";
import { createClub, updateClub, deleteClub, getClubs, getClubById } from "../services/club.service";
import { getClubChatId, getOrCreateClubChat } from "../services/chatroom.service";
import { getChatroomMemberTokens } from "../services/fcm.service";
import { createGroupChatroom, deleteFirestoreChatroom } from "../utils/firebase/managefirestore";
import { handleJoinChatroom, handleRemoveAllFromChatroom } from "../utils/firebase/subscribeFromTopic";

// ฟังก์ชัน: ดึง Path รูปภาพ
const getImagePath = ( files: { [fieldname: string]: Express.Multer.File[] } | undefined, fieldname: string, folder: string, currentPath?: string) => {
  return files?.[fieldname]?.[0]
    ? `/uploads/${folder}/${files[fieldname][0].filename}`
    : currentPath;
};

// ฟังก์ชัน: สร้าง Club
export const createClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { name, description, joinPolicy } = req.body;

    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const profileImage = getImagePath(files, "profileImage", "club_profileImage");
    const bannerImage = getImagePath(files, "bannerImage", "club_banner");

    if (!name) return res.status(400).json({ message: "name is required" });

    // @ts-ignore
    const club = await createClub(userId, { name, description, joinPolicy, profileImage, bannerImage });
    const chatId = await getOrCreateClubChat(club.id, userId);

    await Promise.all([
      createGroupChatroom(chatId, userId),
      handleJoinChatroom(userId, chatId)
    ]);

    return res.status(201).json({ data: club });
  } catch (error) {
    return handleClubError(res, error, "create");
  }
};

// ฟังก์ชัน: แก้ไข Club
export const updateClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { clubId } = req.params;

    const requiredFields = ["name", "description", "joinPolicy", "profileImage", "bannerImage"];

    for (const field of requiredFields) {
      if (!(field in req.body)) {
        return res.status(400).json({ message: `${field} field is required` });
      }
    }

    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const profileImage = getImagePath(files, "profileImage", "club_profileImage", req.body.profileImage);
    const bannerImage = getImagePath(files, "bannerImage", "club_banner", req.body.bannerImage);

    await updateClub(clubId as string, userId, {
      ...req.body,
      profileImage,
      bannerImage
    });

    return res.status(200).json({ message: "Club updated successfully" });
  } catch (error) {
    return handleClubError(res, error, "update");
  }
};

// ฟังก์ชัน: ลบ Club
export const deleteClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const clubId = req.params.clubId as string;

    const chatId = await getClubChatId(clubId);
    let memberTokens: string[] = [];

    if (chatId) {
      memberTokens = await getChatroomMemberTokens(chatId);
    }

    await deleteClub(clubId, userId);

    if (chatId) {
      await Promise.all([
        deleteFirestoreChatroom(chatId),
        handleRemoveAllFromChatroom(memberTokens, chatId)
      ]);
    }

    return res.status(200).json({ message: "Club deleted successfully" });
  } catch (error) {
    return handleClubError(res, error, "delete");
  }
};

// ฟังก์ชัน: ดึงรายการ Club
export const getClubsController = async (req: Request, res: Response) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);
    const name = typeof req.query.name === "string" ? req.query.name : undefined;
    const me = req.query.me === "true";
    const userId = me ? req.user!.id : undefined;

    const clubs = await getClubs(limit, start, name, userId);

    return res.status(200).json({ data: clubs });
  } catch (error) {
    return handleClubError(res, error, "getClubs");
  }
};

// ฟังก์ชัน: ดึง Club ตาม ID
export const getClubByIdController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { clubId } = req.params;

    const club = await getClubById(clubId as string, userId);

    return res.status(200).json({ data: club });
  } catch (error) {
    return handleClubError(res, error, "getClubById");
  }
};
