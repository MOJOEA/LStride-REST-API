
import { Request, Response } from "express";
import { getChatrooms } from "../services/chatroom.service";
import { getPagination } from "../utils/pagination";

// ฟังก์ชัน: ดึงรายการ Chatroom ของผู้ใช้
export const getChatroomsController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;

    const { limit, start } = getPagination(req.query, { floorLimit: true, floorStart: true });
    const name = typeof req.query.name === "string" ? req.query.name.trim() : undefined;

    const chatrooms = await getChatrooms(userId as string, limit, start, name);

    return res.status(200).json({
      data: chatrooms,
    });
  } catch (error) {
    console.error("Error in getChatroomsController:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
