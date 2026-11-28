
import { Request, Response } from "express";
import { handleControllerError } from "../Error/workoutTemplate.controller.error";
import { Visibility } from "@prisma/client";

import { getPublicWorkoutTemplates, getMyWorkoutTemplates, getFollowingWorkoutTemplates, getWorkoutTemplateById } from "../services/workoutTemplate.service";
import { createWorkoutTemplate, updateWorkoutTemplate, deleteWorkoutTemplate,} from "../services/workoutTemplate.service";

// ฟังก์ชัน: จัดการ Error ของ Workout Template


// ฟังก์ชัน: ตรวจสอบ Visibility
const isValidVisibility = (visibility: unknown): visibility is Visibility => {
  return Object.values(Visibility).includes(visibility as Visibility);
};

export const getWorkoutTemplateByIdController = async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;
    // @ts-ignore
    const result = await getWorkoutTemplateById(templateId);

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
    if (visibility && !isValidVisibility(visibility)) return res.status(400).json({ message: "Invalid visibility" });

    const template = await createWorkoutTemplate(userId, { name, description, visibility });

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

    if (visibility && !isValidVisibility(visibility)) {
      return res.status(400).json({ message: "Invalid visibility" });
    }

    const template = await updateWorkoutTemplate(id as string, userId, { name, description, visibility, });

    return res.status(200).json({ data: template,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to update workout template");
  }
};

// ฟังก์ชัน: ลบ Workout Template
export const deleteWorkoutTemplateController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const result = await deleteWorkoutTemplate(id as string, userId);

    return res.status(201).json({ data: result,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete workout template");
  }
};

// ฟังก์ชัน: ดึง Public Workout Templates
export const getPublicWorkoutTemplatesController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const templates = await getPublicWorkoutTemplates(userId, limit);

    return res.status(201).json({ data: templates,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to get workout templates");
  }
};

// ฟังก์ชัน: ดึง Workout Templates ของตัวเอง
export const getMyWorkoutTemplatesController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const templates = await getMyWorkoutTemplates(userId, limit);

    return res.status(201).json({ data: templates,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to get your workout templates");
  }
};

// ฟังก์ชัน: ดึง Workout Templates ของผู้ใช้ที่ติดตาม
export const getFollowingWorkoutTemplatesController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const templates = await getFollowingWorkoutTemplates(userId, limit);
    
    return res.status(201).json({ data: templates, });
  } catch (error) {
    return handleControllerError(res, error, "Failed to get following workout templates");
  }
};
