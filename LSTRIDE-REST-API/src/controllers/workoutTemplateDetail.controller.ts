
import { Request, Response } from "express";
import { handleControllerError } from "../Error/workoutTemplateDetail.controller.error";
import { createWorkoutTemplateDetail, updateWorkoutTemplateDetail, deleteWorkoutTemplateDetail, } from "../services/workoutTemplateDetail.service";

// ฟังก์ชัน: สร้างรายละเอียดตารางฝึก
export const createWorkoutTemplateDetailController = async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;
    const { exerciseId, sets = 0, reps = 0, weight = 0} = req.body;

    if (!exerciseId) {
      return res.status(400).json({ message: "exerciseId is required" });
    }

    await createWorkoutTemplateDetail( templateId as string, { exerciseId, sets: sets ?? 0, reps: reps ?? 0, weight: weight ?? 0 } );
    return res.status(201).json({ message: "Workout template detail created successfully" });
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

    await updateWorkoutTemplateDetail(detailId as string, { sets, reps, weight, });
    return res.status(201).json({ message: "Workout template detail updated successfully" });
  } catch (error) {
    return handleControllerError(res, error, "Failed to update workout template detail");
  }
};

export const deleteWorkoutTemplateDetailController = async (req: Request, res: Response) => {
  try {
    const { detailId } = req.params;
    
    await deleteWorkoutTemplateDetail(detailId as string);

    return res.status(200).json({ message: "Workout template detail deleted successfully" });
  } catch (error) {
    return handleControllerError(res, error, "Failed to delete workout template detail");
  }
};
