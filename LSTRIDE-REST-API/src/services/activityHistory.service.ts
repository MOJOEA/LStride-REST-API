
import { prisma } from "../lib/prisma";
import type { CreateActivityHistoryData } from "../model/activityHistory.model";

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
