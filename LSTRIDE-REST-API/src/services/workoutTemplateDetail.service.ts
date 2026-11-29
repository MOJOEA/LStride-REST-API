
import { prisma } from "../lib/prisma";
import { omitNoUpdateValues } from "../utils/omitNoUpdateValues";
import { workoutTemplateDetailInclude as detailInclude, type CreateWorkoutTemplateDetailData, type UpdateWorkoutTemplateDetailData } from "../model/workoutTemplateDetail.model";

// ฟังก์ชัน: จัดรูปแบบข้อมูลรายละเอียดตารางฝึก
const formatDetail = (detail: any) => {
  const { exercise, ...data } = detail;
  return { ...data, exerciseName: exercise.name, images: exercise.images };
};

// ฟังก์ชัน: ตรวจสอบรายละเอียดตารางฝึก
const verifyDetail = async (detailId: string) => {
  const detail = await prisma.workoutTemplateDetail.findUnique({
    where: { id: detailId },
  });

  if (!detail) throw new Error("Workout template detail not found");
  return detail;
};

// ฟังก์ชัน: เพิ่มท่าออกกำลังกายเข้าในตารางฝึก
export const createWorkoutTemplateDetail = async (
  templateId: string,
  data: CreateWorkoutTemplateDetailData
) => {
  const [template, exercise, existingDetail] = await Promise.all([
    prisma.workoutTemplate.findUnique({ where: { id: templateId } }),
    prisma.exercise.findUnique({ where: { id: data.exerciseId } }),
    prisma.workoutTemplateDetail.findFirst({
      where: { templateId, exerciseId: data.exerciseId },
    }),
  ]);

  if (!template) throw new Error("Workout template not found");
  if (!exercise) throw new Error("Exercise not found");
  if (existingDetail) throw new Error("This exercise already exists in this workout template");

  const detail = await prisma.workoutTemplateDetail.create({
    // @ts-ignore
    data: { templateId, ...data },
    include: detailInclude,
  });

  return formatDetail(detail);
};

// ฟังก์ชัน: แก้ไขรายละเอียดตารางฝึก
export const updateWorkoutTemplateDetail = async (
  detailId: string,
  data: UpdateWorkoutTemplateDetailData
) => {
  await verifyDetail(detailId);

  const detail = await prisma.workoutTemplateDetail.update({
    where: { id: detailId },
    data: omitNoUpdateValues(data),
    include: detailInclude,
  });

  return formatDetail(detail);
};

// ฟังก์ชัน: ลบรายละเอียดตารางฝึก
export const deleteWorkoutTemplateDetail = async (detailId: string) => {
  await verifyDetail(detailId);
  await prisma.workoutTemplateDetail.delete({ where: { id: detailId } });

  return { message: "Workout template detail deleted successfully" };
};
