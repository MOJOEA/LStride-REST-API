
import { Request, Response } from "express";
import { createClub, updateClub, deleteClub, getClubs, getClubById } from "../services/club.service";
import { getClubChatId, getOrCreateClubChat } from "../services/chatroom.service";
import { getChatroomMemberTokens } from "../services/fcm.service";
import { createGroupChatroom, deleteFirestoreChatroom } from "../utils/firebase/managefirestore";
import { handleJoinChatroom, handleRemoveAllFromChatroom } from "../utils/firebase/subscribeFromTopic";


// ฟังก์ชัน: จัดการ Error ของ Club
const handleClubError = (res: Response, error: unknown, action?: string) => {
  console.error(error);

  if (error instanceof Error) {
    if (error.message === "Club not found") { return res.status(404).json({ message: "Club not found" });}
    if (error.message === "Forbidden" && action) { return res.status(403).json({ message: `Only club owner can ${action} this club` });}
  }
  return res.status(500).json({ message: "Internal server error" });
};


// ฟังก์ชัน: สร้าง Club
export const createClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { name, description, joinPolicy } = req.body;

    const files = req.files as {
      [fieldname: string]: Express.Multer.File[];
    };

    const profileImage = files?.profileImage?.[0]
      ? `/uploads/club_profileImage/${files.profileImage[0].filename}`
      : undefined;

    const bannerImage = files?.bannerImage?.[0]
      ? `/uploads/club_banner/${files.bannerImage[0].filename}`
      : undefined;

    if (!name) return res.status(400).json({ message: "name is required" });

     // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const club = await createClub(userId, {
      name,
      description,
      joinPolicy,
      profileImage,
      bannerImage,
    });

    const chatId = await getOrCreateClubChat(club.id, userId);

    await Promise.all([
      createGroupChatroom(chatId, userId),
      handleJoinChatroom(userId, chatId)
    ]);

    return res.status(201).json(club);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// ฟังก์ชัน: แก้ไข Club
export const updateClubController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { clubId } = req.params;

    const requiredFields = [ "name", "description", "joinPolicy", "profileImage", "bannerImage",];

    for (const field of requiredFields) {
      if (!(field in req.body)) {
        return res.status(400).json({ message: `${field} field is required`, });
      }
    }

    const files = req.files as {
      [fieldname: string]: Express.Multer.File[];
    };

    const profileImage = files?.profileImage?.[0]
      ? `/uploads/club_profileImage/${files.profileImage[0].filename}`
      : req.body.profileImage;

    const bannerImage = files?.bannerImage?.[0]
      ? `/uploads/club_banner/${files.bannerImage[0].filename}`
      : req.body.bannerImage;

    const club = await updateClub(clubId as string, userId, {
      ...req.body,
      profileImage,
      bannerImage,
    });

    return res.status(200).json(club);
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

    const clubs = await getClubs(limit, start, name);
    return res.status(200).json({ limit, start, name: name ?? null, data: clubs });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// ฟังก์ชัน: ดึง Club ตาม ID
export const getClubByIdController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { clubId } = req.params;
    const club = await getClubById(clubId as string, userId);

    return res.status(200).json(club);
  } catch (error) {
    return handleClubError(res, error);
  }
};
