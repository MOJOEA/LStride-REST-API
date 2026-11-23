
import { prisma } from "../lib/prisma";

type CreateActivityHistoryData = {
  exerciseId: string;
  sets: number;
  reps: number;
  weight?: number | null;
};

export const createActivityHistories = async (
  userId: string,
  activities: CreateActivityHistoryData[]
) => {
  return prisma.$transaction(
    activities.map((activity) =>
      prisma.activityHistory.create({
        data: {
          userId,
          exerciseId: activity.exerciseId,
          sets: activity.sets,
          reps: activity.reps,
          weight: activity.weight ?? null,
        },
      })
    )
  );
};
