
import { Request, Response } from "express";
import { createWorkoutTemplateDetail, updateWorkoutTemplateDetail, deleteWorkoutTemplateDetail, } from "../services/workoutTemplateDetail.service";

// ฟังก์ชัน: จัดการ Error ของ Workout Template Detail
const handleControllerError = (res: Response, error: unknown, defaultMessage: string) => {
  console.error(error);

  const errorMessage = error instanceof Error ? error.message : "";
  const isNotFound = errorMessage.includes("not found") || errorMessage.includes("Not Found");
  if (isNotFound) { return res.status(404).json({ message: errorMessage });}

  return res.status(500).json({ message: defaultMessage });
};

// ฟังก์ชัน: สร้างรายละเอียดตารางฝึก
export const createWorkoutTemplateDetailController = async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;
    const { exerciseId} = req.body;

    const sets = 0;
    const reps = 0;
    const weight = 0;

    if (!exerciseId) {
      return res.status(400).json({ message: "exerciseId is required" });
    }

    const detail = await createWorkoutTemplateDetail( templateId as string, { exerciseId, sets, reps, weight } );
    return res.status(201).json({ data: detail,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to create workout template detail");
  }
};

// ฟังก์ชัน: แก้ไขรายละเอียดตารางฝึก
export const updateWorkoutTemplateDetailController = async ( req: Request, res: Response ) => {
  try {
    const { detailId } = req.params;
    const { sets, reps, weight } = req.body;

    if ( sets === undefined || reps === undefined || weight === undefined ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const detail = await updateWorkoutTemplateDetail(detailId as string, { sets, reps, weight, });
    return res.status(201).json({ data: detail,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to update workout template detail");
  }
};

export const deleteWorkoutTemplateDetailController = async (req: Request, res: Response) => {
  try {
    const { detailId } = req.params;
    
    const result = await deleteWorkoutTemplateDetail(detailId as string);

    return res.status(201).json({ data: result,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete workout template detail");
  }
};
