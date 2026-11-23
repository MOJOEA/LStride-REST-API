
import { Request, Response } from "express";
import { getExercises, getExerciseById, createExercise, updateExercise, deleteExercise } from "../services/exercise.service";

// ฟังก์ชัน: ดึงรายการ Exercise
export const getExercisesController = async (req: Request, res: Response) => {
  try {
    const { name, equipment, level, category, muscle, limit } = req.query;

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const exercises = await getExercises({ 
      name: name as string | undefined, 
      equipment: equipment as string | undefined, 
      level: level as string | undefined, 
      category: category as string | undefined, 
      muscle: muscle as string | undefined, 
      limit: limit ? Number(limit) : 20, });

    return res.status(200).json({ success: true, data: exercises });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to get exercises" });
  }
};

// ฟังก์ชัน: ดึง Exercise ตาม ID
export const getExerciseByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const exercise = await getExerciseById(id as string);

    if (!exercise) return res.status(404).json({ success: false, message: "Exercise not found" });

    return res.status(200).json({ success: true, data: exercise });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Failed to get exercise" });
  }
};

// ฟังก์ชัน: จัดการ Error ของ Exercise
const handleExerciseError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (error.message === "EXERCISE_NOT_FOUND") {
      return res.status(404).json({ message: "Exercise not found" });
    }
    if (error.message === "EXERCISE_IN_USE") {
      return res.status(409).json({ message: "Exercise is being used in workout templates" });
    }
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};

// ฟังก์ชัน: สร้าง Exercise
export const createExerciseController = async (req: Request, res: Response) => {
  try {
    const { name, force, level, mechanic, equipment, primaryMuscles, secondaryMuscles, instructions, category, images } = req.body;

    if (!name?.trim() || !level?.trim() || !category?.trim() || !Array.isArray(primaryMuscles) || !Array.isArray(secondaryMuscles) || !Array.isArray(instructions) || !Array.isArray(images)) {
      return res.status(400).json({ message: "Invalid exercise data" });
    }

    const exercise = await createExercise({ name: name.trim(), force, level: level.trim(), mechanic, equipment, primaryMuscles, secondaryMuscles, instructions, category: category.trim(), images, });

    return res.status(201).json({ success: true, data: exercise, });
  } catch (error) {
    return handleExerciseError(res, error, "createExerciseController");
  }
};

// ฟังก์ชัน: แก้ไข Exercise
export const updateExerciseController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, force, level, mechanic, equipment, primaryMuscles, secondaryMuscles, instructions, category, images } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Exercise ID is required" });
    }

    const data = {
      ...(name !== undefined && { name }),
      ...(force !== undefined && { force }),
      ...(level !== undefined && { level }),
      ...(mechanic !== undefined && { mechanic }),
      ...(equipment !== undefined && { equipment }),
      ...(primaryMuscles !== undefined && { primaryMuscles }),
      ...(secondaryMuscles !== undefined && { secondaryMuscles }),
      ...(instructions !== undefined && { instructions }),
      ...(category !== undefined && { category }),
      ...(images !== undefined && { images }),
    };

    if (Object.keys(data).length === 0) {
      return res.status(400).json({ message: "No data provided for update" });
    }

    if (
      (name !== undefined && (typeof name !== "string" || !name.trim())) ||
      (level !== undefined && (typeof level !== "string" || !level.trim())) ||
      (category !== undefined && (typeof category !== "string" || !category.trim())) ||
      (["primaryMuscles", "secondaryMuscles", "instructions", "images"].some((key) => req.body[key] !== undefined && !Array.isArray(req.body[key])))
    ) {
      return res.status(400).json({ message: "Invalid exercise data" });
    }

    const exercise = await updateExercise(id as string, data);

    return res.status(200).json({ success: true, data: exercise });
  } catch (error) {
    return handleExerciseError(res, error, "updateExerciseController");
  }
};

// ฟังก์ชัน: ลบ Exercise
export const deleteExerciseController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteExercise(id as string);

    return res.status(200).json({ success: true, message: "Exercise deleted successfully", });
  } catch (error) {
    return handleExerciseError(res, error, "deleteExerciseController");
  }
};
