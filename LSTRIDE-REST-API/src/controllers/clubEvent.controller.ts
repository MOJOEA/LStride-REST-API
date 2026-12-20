
import { Request, Response } from "express";
import { handleClubActivityError } from "../Error/clubEvent.controller.error";
import { getClubActivities, createClubActivity, updateClubActivity, deleteClubActivity } from "../services/clubEvent.service";

// ฟังก์ชัน: จัดการ Error ของ ClubActivity


// ฟังก์ชัน: ดึงกิจกรรมของ Club
export const getClubActivitiesController = async (req: Request, res: Response) => {
  try {
    const { cid } = req.params;
    const limit = Number(req.query.limit ?? 20);
    const start = Number(req.query.start ?? 0);

    const data = await getClubActivities(cid as string, limit, start);

    return res.status(200).json({ data });
  } catch (error) {
    return handleClubActivityError(res, error, "getClubActivitiesController");
  }
};

// ฟังก์ชัน: สร้างกิจกรรมของ Club
export const createClubActivityController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { cid } = req.params;
    const { description, scheduledAt } = req.body;

    if (typeof description !== "string" || !description.trim() || typeof scheduledAt !== "string" || !scheduledAt.trim()) {
      return res.status(400).json({ message: "description and scheduledAt are required" });
    }

    const data = await createClubActivity(userId, cid as string, {
      description,
      scheduledAt
    });

    return res.status(201).json({ data });
  } catch (error) {
    return handleClubActivityError(res, error, "createClubActivityController");
  }
};

// ฟังก์ชัน: แก้ไขกิจกรรมของ Club
export const updateClubActivityController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { ceid } = req.params;
    const { description, scheduledAt } = req.body;

    await updateClubActivity(userId, ceid as string, {
      description,
      scheduledAt
    });

    return res.status(200).json({ message: "Club activity updated successfully" });
  } catch (error) {
    return handleClubActivityError(res, error, "updateClubActivityController");
  }
};

// ฟังก์ชัน: ลบกิจกรรมของ Club
export const deleteClubActivityController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { ceid } = req.params;

    await deleteClubActivity(userId, ceid as string);

    return res.status(200).json({ message: "Club activity deleted successfully" });
  } catch (error) {
    return handleClubActivityError(res, error, "deleteClubActivityController");
  }
};
