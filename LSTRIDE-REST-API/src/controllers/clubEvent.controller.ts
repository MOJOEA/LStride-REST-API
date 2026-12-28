
import { Request, Response } from "express";
import { handleClubEventError } from "../Error/clubEvent.controller.error";
import { getClubEvents, createClubEvent, updateClubEvent, deleteClubEvent } from "../services/clubEvent.service";

// ฟังก์ชัน: จัดการ Error ของ ClubEvents


// ฟังก์ชัน: ดึงกิจกรรมของ Club
export const getClubEventsController = async (req: Request, res: Response) => {
  try {
    const { cid } = req.params;
    const limit = Number(req.query.limit ?? 20);
    const start = Number(req.query.start ?? 0);

    const data = await getClubEvents(cid as string, limit, start);

    return res.status(200).json({ data });
  } catch (error) {
    return handleClubEventError(res, error, "getClubEventsController");
  }
};

// ฟังก์ชัน: สร้างกิจกรรมของ Club
export const createClubEventController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { cid } = req.params;
    const { title, description, scheduledAt } = req.body;

    if (typeof title !== "string" || !title.trim() || typeof description !== "string" || !description.trim() || typeof scheduledAt !== "string" || !scheduledAt.trim()) {
      return res.status(400).json({ message: "title, description and scheduledAt are required" });
    }

    const data = await createClubEvent(userId, cid as string, {
      title: title.trim(),
      description,
      scheduledAt
    });

    return res.status(201).json({ data });
  } catch (error) {
    return handleClubEventError(res, error, "createClubEventController");
  }
};

// ฟังก์ชัน: แก้ไขกิจกรรมของ Club
export const updateClubEventController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { ceid } = req.params;
    const { title, description, scheduledAt } = req.body;

    await updateClubEvent(userId, ceid as string, {
      title,
      description,
      scheduledAt
    });

    return res.status(200).json({ message: "Club event updated successfully" });
  } catch (error) {
    return handleClubEventError(res, error, "updateClubEventController");
  }
};

// ฟังก์ชัน: ลบกิจกรรมของ Club
export const deleteClubEventController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { ceid } = req.params;

    await deleteClubEvent(userId, ceid as string);

    return res.status(200).json({ message: "Club event deleted successfully" });
  } catch (error) {
    return handleClubEventError(res, error, "deleteClubEventController");
  }
};
