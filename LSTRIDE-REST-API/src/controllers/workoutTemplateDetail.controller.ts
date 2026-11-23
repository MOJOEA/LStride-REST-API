import { Request, Response } from "express";
import { createWorkoutTemplateDetail, updateWorkoutTemplateDetail, deleteWorkoutTemplateDetail, } from "../services/workoutTemplateDetail.service";


export const getWorkoutTemplateDetailsController = async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;
    // @ts-ignore
    const result = await getWorkoutTemplateDetails(templateId);
    return res.status(201).json({ data: result,});
  } catch (error) {
    return handleControllerError(res, error, "Failed to get workout template details");
  }
};

export const createWorkoutTemplateDetailController = async (req: Request, res: Response) => {
  try {
    const { templateId } = req.params;
    const { exerciseId} = req.body;

    const sets = 0;
    const reps = 0;
    const weight = 0;

    if (!exerciseId) {
      return sendError(res, 400, "exerciseId is required");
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
      return sendError(res, 400, "All fields are required");
    }

    const detail = await updateWorkoutTemplateDetail(detailId as string, { sets, reps, weight, });
    return res.status(201).json({ data: detail,});
  } catch (error) {
    return handleControllerError( res, error, "Failed to update workout template detail" );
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

//-------------------------------------------------------------------------------------------------------

const sendError = (res: Response, statusCode: number, message: string) => {
  return res.status(statusCode).json({ message });
};

const handleControllerError = (res: Response, error: any, defaultMessage: string) => {
  console.error(error);
  
  // ตรวจสอบข้อความ Error ยอดนิยม เพื่อส่ง 404 (Not Found)
  const errorMessage = error?.message || "";
  const isNotFound = 
    errorMessage.includes("not found") || 
    errorMessage.includes("Not Found");

  if (isNotFound) {
    return sendError(res, 404, errorMessage);
  }

  // หากเป็น Error อื่นๆ ให้ส่ง 500 (Internal Server Error)
  return sendError(res, 500, defaultMessage);
};