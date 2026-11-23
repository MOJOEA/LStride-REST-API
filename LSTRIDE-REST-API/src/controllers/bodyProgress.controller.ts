
import { Request, Response } from "express";
import { getBodyProgress, createBodyProgress, updateBodyProgress, deleteBodyProgress } from "../services/bodyProgress.service";

// ฟังก์ชัน: จัดการ Error ของ BodyProgress
const handleBodyProgressError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "INVALID_DATE") return res.status(400).json({ message: "Invalid month format. Use YYYY-MM" });
    if (error.message === "BODY_PROGRESS_NOT_FOUND") return res.status(404).json({ message: "Body progress not found" });
    if (error.message === "INVALID_RECORDED_AT") return res.status(400).json({ message: "Recorded date must be within the specified month" });
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};

// ฟังก์ชัน: ดึงข้อมูล BodyProgress ตามเดือน
export const getBodyProgressController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { date } = req.params;
    const data = await getBodyProgress(userId, date as string);

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return handleBodyProgressError(res, error, "getBodyProgressController");
  }
};


// ฟังก์ชัน: สร้างข้อมูล BodyProgress ตามเดือน
export const createBodyProgressController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { date } = req.params;
    const { weight, height, recordedAt } = req.body;

    const photo = req.file
      ? `/uploads/body/${req.file.filename}`
      : undefined;

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const data = await createBodyProgress(userId, date as string, {
      weight: weight !== undefined && weight !== "" ? Number(weight) : undefined,
      height: height !== undefined && height !== "" ? Number(height) : undefined,
      photo,
      recordedAt
    });

    return res.status(201).json({ success: true, data });
  } catch (error) {
    return handleBodyProgressError(res, error, "createBodyProgressController");
  }
};

// ฟังก์ชัน: แก้ไขข้อมูล BodyProgress
export const updateBodyProgressController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { bid } = req.params;
    const { weight, height, recordedAt } = req.body;

    const photo = req.file
      ? `/uploads/body/${req.file.filename}`
      : undefined;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const data = await updateBodyProgress(userId, bid as string, {
      weight: weight !== undefined && weight !== "" ? Number(weight) : undefined,
      height: height !== undefined && height !== "" ? Number(height) : undefined,
      photo,
      recordedAt
    });

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return handleBodyProgressError(res, error, "updateBodyProgressController");
  }
};

// ฟังก์ชัน: ลบข้อมูล BodyProgress
export const deleteBodyProgressController = async (req: Request, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const userId = req.user.id;
    const { bid } = req.params;

    await deleteBodyProgress(userId, bid as string);

    return res.status(200).json({ message: "Body progress deleted successfully" });
  } catch (error) {
    return handleBodyProgressError(res, error, "deleteBodyProgressController");
  }
};
