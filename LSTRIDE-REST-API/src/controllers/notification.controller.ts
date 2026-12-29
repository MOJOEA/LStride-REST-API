
import { Request, Response } from "express";
import { deleteNotification, getNotifications } from "../services/notification.service";
import { getPagination } from "../utils/pagination";

// ฟังก์ชัน: ดึงรายการแจ้งเตือนของผู้ใช้
export const getNotificationsController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const uid = req.user.id;
    const { limit } = getPagination(req.query);
    const cursor = typeof req.query.cursor === "string" ? req.query.cursor : undefined;

    const notifications = await getNotifications(uid, limit, cursor);

    return res.status(200).json({
      data: notifications.data,
      nextCursor: notifications.nextCursor,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CURSOR") {
      return res.status(400).json({ message: "Invalid notification cursor" });
    }
    console.error("Error in getNotificationsController:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteNotificationController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    await deleteNotification(req.user.id, req.params.nid as string);
    return res.status(200).json({ message: "Notification deleted successfully" });
  } catch (error) {
    if (error instanceof Error && error.message === "NOTIFICATION_NOT_FOUND") {
      return res.status(404).json({ message: "Notification not found" });
    }

    console.error("Error in deleteNotificationController:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
