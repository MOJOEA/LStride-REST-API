
import { Request, Response } from "express";
import { handleControllerError } from "../Error/workoutTemplate.controller.error";
import { Visibility } from "@prisma/client";
import { getWorkoutTemplatesForUser, getWorkoutTemplateById, createWorkoutTemplate, updateWorkoutTemplate, deleteWorkoutTemplate } from "../services/workoutTemplate.service";
import { sendNewWorkoutTemplateNotification } from "../utils/firebase/notification";
import { getMe } from "../services/user.service";
import { getPagination } from "../utils/pagination";
import { isEnumValue } from "../utils/isEnumValue";
import { createNewWorkoutTemplateNotification } from "../services/notification.service";


export const getWorkoutTemplateByIdController = async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;
    // @ts-ignore
    const result = await getWorkoutTemplateById(templateId, req.user!.id);

    return res.status(200).json({ data: result });
  } catch (error) {
    return handleControllerError(res, error, "Failed to get workout template details");
  }
};

// ฟังก์ชัน: สร้าง Workout Template
export const createWorkoutTemplateController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { name, description, visibility } = req.body;

    if (!name) return res.status(400).json({ message: "name is required" });
    if (visibility && !isEnumValue(Visibility, visibility)) return res.status(400).json({ message: "Invalid visibility" });

    const template = await createWorkoutTemplate(userId, { name, description, visibility });

    try {
      const creator = await getMe(userId);
      if (!creator) throw new Error("USER_NOT_FOUND");

      await Promise.all([
        createNewWorkoutTemplateNotification({ id: template.id, creatorId: userId, creatorName: creator.name, name: template.name }),
        sendNewWorkoutTemplateNotification(userId, creator.name, template.id, template.name)
      ]);
    } catch (error) {
      console.error("Failed to create or send new workout template notifications:", error);
    }

    return res.status(201).json({ data: template,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to create workout template");
  }
};

// ฟังก์ชัน: แก้ไข Workout Template
export const updateWorkoutTemplateController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const { name, description, visibility } = req.body;

    if ( name === undefined || description === undefined || visibility === undefined ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (visibility && !isEnumValue(Visibility, visibility)) {
      return res.status(400).json({ message: "Invalid visibility" });
    }

    await updateWorkoutTemplate(id as string, userId, { name, description, visibility, });

    return res.status(200).json({ message: "Workout template updated successfully" });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update workout template");
  }
};

// ฟังก์ชัน: ลบ Workout Template
export const deleteWorkoutTemplateController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    await deleteWorkoutTemplate(id as string, userId);

    return res.status(200).json({ message: "Workout template deleted successfully" });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete workout template");
  }
};

// ฟังก์ชัน: ดึง Workout Templates ตามตัวกรอง
export const getWorkoutTemplatesController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { limit } = getPagination(req.query);
    const name = typeof req.query.name === "string" ? req.query.name.trim() : undefined;
    const me = req.query.me === "true";
    const following = req.query.following === "true";

    if (me && following) {
      return res.status(400).json({ message: "me and following cannot both be true" });
    }

    const templates = await getWorkoutTemplatesForUser(userId, limit, me ? "me" : following ? "following" : "all", name);

    return res.status(200).json({ data: templates });
  } catch (error) {
    return handleControllerError(res, error, "Failed to get workout templates");
  }
};
