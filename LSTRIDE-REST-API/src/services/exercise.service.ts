
import { prisma } from "../lib/prisma";

interface ExerciseQuery {
  name?: string;
  equipment?: string;
  level?: string;
  category?: string;
  muscle?: string;
  limit?: number;
}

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
    select: {
      id: true,
      name: true,
      // @ts-ignore
      primaryMuscles: true,
      level: true,
      category: true,
      images: true,
    },
    take: Math.min(limit, 100),
    orderBy: { name: "asc" },
  });
};

// ฟังก์ชัน: ดึงข้อมูลท่าออกกำลังกายตาม ID
export const getExerciseById = async (id: string) => {
  return prisma.exercise.findUnique({ where: { id } });
};

// ฟังก์ชัน: สร้าง Exercise
export const createExercise = async (data: {
  name: string;
  force?: string | null;
  level: string;
  mechanic?: string | null;
  equipment?: string | null;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  category: string;
  images: string[];
}) => {
  return prisma.exercise.create({ data });
};

// ฟังก์ชัน: แก้ไข Exercise
export const updateExercise = async (eid: string, data: {
  name?: string;
  force?: string | null;
  level?: string;
  mechanic?: string | null;
  equipment?: string | null;
  primaryMuscles?: string[];
  secondaryMuscles?: string[];
  instructions?: string[];
  category?: string;
  images?: string[];
}) => {
  const exercise = await prisma.exercise.findUnique({ where: { id: eid } });
  if (!exercise) throw new Error("EXERCISE_NOT_FOUND");

  return prisma.exercise.update({ where: { id: eid }, data });
};

// ฟังก์ชัน: ลบ Exercise
export const deleteExercise = async (eid: string) => {
  const exercise = await prisma.exercise.findUnique({ where: { id: eid } });
  if (!exercise) throw new Error("EXERCISE_NOT_FOUND");

  const usedExercise = await prisma.workoutTemplateDetail.count({ where: { exerciseId: eid } });
  if (usedExercise > 0) throw new Error("EXERCISE_IN_USE");

  return prisma.exercise.delete({ where: { id: eid } });
};
