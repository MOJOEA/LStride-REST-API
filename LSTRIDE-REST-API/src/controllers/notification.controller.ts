
import { Request, Response } from "express";
import { getNotifications } from "../services/notification.service";
import { getPagination } from "../utils/pagination";

// ฟังก์ชัน: ดึงรายการแจ้งเตือนของผู้ใช้
export const getNotificationsController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const uid = req.user.id;
    const { limit, start } = getPagination(req.query);

    const notifications = await getNotifications(uid, limit, start);

    return res.status(200).json({
      data: notifications,
    });
  } catch (error) {
    console.error("Error in getNotificationsController:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
