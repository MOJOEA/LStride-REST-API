
import { prisma } from "../lib/prisma";
import type { CreateExerciseData, ExerciseQuery, UpdateExerciseData } from "../model/exercise.model";
import { exerciseDetailSelect, exerciseSummarySelect } from "../model/exercise.model";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";

const getExerciseOrThrow = async (exerciseId: string) => {
  const exercise = await prisma.exercise.findUnique({ where: { id: exerciseId } });
  if (!exercise) throw new Error("EXERCISE_NOT_FOUND");
  return exercise;
};

// ฟังก์ชัน: ค้นหารายการท่าออกกำลังกาย
export const getExercises = async ({ name, equipment, level, category, muscle, limit = 50 }: ExerciseQuery) => {
  return prisma.exercise.findMany({
    where: {
      ...(name && { name: { contains: name, mode: "insensitive" } }),
      ...(equipment && { equipment: { equals: equipment, mode: "insensitive" } }),
      ...(level && { level: { equals: level, mode: "insensitive" } }),
      ...(category && { category: { equals: category, mode: "insensitive" } }),
      ...(muscle && {
        OR: [
          { // @ts-ignore
            primaryMuscles: { has: muscle },
          },
          { secondaryMuscles: { has: muscle } },
        ],
      }),
    },
    select: exerciseSummarySelect,
    take: Math.min(limit, 100),
    orderBy: { name: "asc" },
  });
};

// ฟังก์ชัน: ดึงข้อมูลท่าออกกำลังกายตาม ID
export const getExerciseById = async (id: string) => {
  return prisma.exercise.findUnique({ where: { id }, select: exerciseDetailSelect });
};

// ฟังก์ชัน: สร้าง Exercise
export const createExercise = async (data: CreateExerciseData) => {
  return prisma.exercise.create({ data });
};

// ฟังก์ชัน: แก้ไข Exercise
export const updateExercise = async (eid: string, data: UpdateExerciseData) => {
  const exercise = await getExerciseOrThrow(eid);

  const existingImages = data.existingImages ?? exercise.images;
  if (existingImages.some((image) => !exercise.images.includes(image))) {
    throw new Error("INVALID_EXERCISE_IMAGES");
  }

  const removedImages = exercise.images.filter((image) => !existingImages.includes(image));
  const { existingImages: _existingImages, images = [], ...fields } = data;
  const updatedExercise = await prisma.exercise.update({
    where: { id: eid },
    data: { ...omitNoUpdateValues(fields), images: [...existingImages, ...images] },
  });

  return { exercise: updatedExercise, removedImages };
};

// ฟังก์ชัน: ลบ Exercise
export const deleteExercise = async (eid: string) => {
  await getExerciseOrThrow(eid);

  const usedExercise = await prisma.workoutTemplateDetail.count({ where: { exerciseId: eid } });
  if (usedExercise > 0) throw new Error("EXERCISE_IN_USE");

  return prisma.exercise.delete({ where: { id: eid } });
};
