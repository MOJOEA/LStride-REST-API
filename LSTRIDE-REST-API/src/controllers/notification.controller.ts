
import { Request, Response } from "express";
import { getNotifications } from "../services/notification.service";

// ฟังก์ชัน: ดึงรายการแจ้งเตือนของผู้ใช้
export const getNotificationsController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const uid = req.user.id;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const start = Math.max(Number(req.query.start) || 0, 0);

    const notifications = await getNotifications(uid, limit, start);

    return res.status(200).json({
      success: true,
      data: notifications,
    });
  } catch (error) {
    console.error("Error in getNotificationsController:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
