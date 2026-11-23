
import { Request, Response } from "express";
import { Visibility } from "@prisma/client";

import { getPublicWorkoutTemplates, getMyWorkoutTemplates, getFollowingWorkoutTemplates, getWorkoutTemplateById } from "../services/workoutTemplate.service";
import { createWorkoutTemplate, updateWorkoutTemplate, deleteWorkoutTemplate,} from "../services/workoutTemplate.service";

export const getWorkoutTemplateByIdController = async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;
    // @ts-ignore
    const result = await getWorkoutTemplateById(templateId);

    return sendSuccess(res, result);
  } catch (error) {
    return handleControllerError(res, error, "Failed to get workout template details");
  }
};

// ฟังก์ชัน: สร้าง Workout Template
export const createWorkoutTemplateController = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { name, description, visibility } = req.body;

    if (!name) return sendError(res, 400, "name is required");
    if (visibility && !isValidVisibility(visibility)) return sendError(res, 400, "Invalid visibility");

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
      return sendError(res, 400, "All fields are required");
    }

    if (visibility && !isValidVisibility(visibility)) {
      return sendError(res, 400, "Invalid visibility");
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
    const limit = getTemplateLimit(req);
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
    const limit = getTemplateLimit(req);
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
    const limit = getTemplateLimit(req);
    const templates = await getFollowingWorkoutTemplates(userId, limit);
    
    return res.status(201).json({ data: templates, });
  } catch (error) {
    return handleControllerError(res, error, "Failed to get following workout templates");
  }
};

//-----------------------------------------------------------------------------------------------------
// ฟังก์ชัน: ส่ง Response สำเร็จ
const sendSuccess = (res: Response, data: unknown, statusCode = 200) => {
  return res.status(statusCode).json(data);
};

// ฟังก์ชัน: ส่ง Response Error
const sendError = (res: Response, statusCode: number, message: string) => {
  return res.status(statusCode).json({ message });
};

// ฟังก์ชัน: จัดการ Error ของ Workout Template
const handleControllerError = (res: Response, error: unknown, defaultMessage: string) => {
  console.error(error);

  const errorMessage = error instanceof Error ? error.message : "";

  if (errorMessage === "TEMPLATE_NOT_FOUND") {
    return sendError(res, 404, "Workout template not found");
  }

  if (errorMessage === "FORBIDDEN") {
    const message = defaultMessage.includes("get")
      ? "You do not have permission to view this template"
      : "You are not the creator of this template";

    return sendError(res, 403, message);
  }

  return sendError(res, 500, defaultMessage);
};

// ฟังก์ชัน: ตรวจสอบ Visibility
const isValidVisibility = (visibility: unknown): visibility is Visibility => {
  return Object.values(Visibility).includes(visibility as Visibility);
};

// ฟังก์ชัน: ดึงจำนวน Template ตาม Limit
const getTemplateLimit = (req: Request) => {
  return Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
};
