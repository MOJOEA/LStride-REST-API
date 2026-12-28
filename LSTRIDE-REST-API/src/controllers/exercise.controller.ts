
import { Request, Response } from "express";
import { handleExerciseError } from "../Error/exercise.controller.error";
import { getExercises, getExerciseById, createExercise, updateExercise, deleteExercise } from "../services/exercise.service";
import { cleanupUploadedExerciseImages, deleteExerciseImages } from "../services/exercise-image.service";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";
import { getUploadedImagePaths } from "../utils/uploadedImageFiles";

const parseStringArray = (value: unknown): string[] | undefined => {
  let parsed = value;

  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      return undefined;
    }
  }

  return Array.isArray(parsed) && parsed.every((item) => typeof item === "string")
    ? parsed
    : undefined;
};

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

    return res.status(200).json({ data: exercises });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to get exercises" });
  }
};

// ฟังก์ชัน: ดึง Exercise ตาม ID
export const getExerciseByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const exercise = await getExerciseById(id as string);
    if (!exercise) return res.status(404).json({ message: "Exercise not found" });

    return res.status(200).json({ data: exercise });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to get exercise" });
  }
};

// ฟังก์ชัน: จัดการ Error ของ Exercise


// ฟังก์ชัน: สร้าง Exercise
export const createExerciseController = async (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || [];

  try {
    const { name, force, level, mechanic, equipment, category } = req.body;
    const primaryMuscles = parseStringArray(req.body.primaryMuscles);
    const secondaryMuscles = parseStringArray(req.body.secondaryMuscles);
    const instructions = parseStringArray(req.body.instructions);

    if (!name?.trim() || !level?.trim() || !category?.trim() || !primaryMuscles || !secondaryMuscles || !instructions || req.body.images !== undefined) {
      await cleanupUploadedExerciseImages(files);
      return res.status(400).json({ message: "Invalid exercise data" });
    }

    const images = getUploadedImagePaths(files, "exercises");
    const exercise = await createExercise({ name: name.trim(), force, level: level.trim(), mechanic, equipment, primaryMuscles, secondaryMuscles, instructions, category: category.trim(), images });

    return res.status(201).json({ data: exercise, });
  } catch (error) {
    await cleanupUploadedExerciseImages(files);
    return handleExerciseError(res, error, "createExerciseController");
  }
};

// ฟังก์ชัน: แก้ไข Exercise
export const updateExerciseController = async (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || [];

  try {
    const { id } = req.params;
    const { name, force, level, mechanic, equipment, category } = req.body;
    const arrayFields = ["primaryMuscles", "secondaryMuscles", "instructions"] as const;
    const arrays = Object.fromEntries(arrayFields.map((field) => [field, parseStringArray(req.body[field])]));
    const existingImages = req.body.existingImages === undefined
      ? undefined
      : parseStringArray(req.body.existingImages);

    if (!id) {
      return res.status(400).json({ message: "Exercise ID is required" });
    }

    const data = omitNoUpdateValues({
      name,
      force,
      level,
      mechanic,
      equipment,
      category,
      ...arrays,
    });

    if (Object.keys(data).length === 0 && files.length === 0 && existingImages === undefined) {
      await cleanupUploadedExerciseImages(files);
      return res.status(400).json({ message: "No data provided for update" });
    }

    if (
      (name !== undefined && (typeof name !== "string" || !name.trim())) ||
      (level !== undefined && (typeof level !== "string" || !level.trim())) ||
      (category !== undefined && (typeof category !== "string" || !category.trim())) ||
      (arrayFields.some((key) => req.body[key] !== undefined && !arrays[key])) ||
      (req.body.images !== undefined) ||
      (req.body.existingImages !== undefined && !existingImages)
    ) {
      await cleanupUploadedExerciseImages(files);
      return res.status(400).json({ message: "Invalid exercise data" });
    }

    const images = getUploadedImagePaths(files, "exercises");
    const { removedImages } = await updateExercise(id as string, {
      ...data,
      images,
      ...(existingImages !== undefined && { existingImages }),
    });

    try {
      await deleteExerciseImages(removedImages);
    } catch {
    }

    return res.status(200).json({ message: "Exercise updated successfully" });
  } catch (error) {
    await cleanupUploadedExerciseImages(files);
    return handleExerciseError(res, error, "updateExerciseController");
  }
};

// ฟังก์ชัน: ลบ Exercise
export const deleteExerciseController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await deleteExercise(id as string);

    return res.status(200).json({ message: "Exercise deleted successfully", });
  } catch (error) {
    return handleExerciseError(res, error, "deleteExerciseController");
  }
};
