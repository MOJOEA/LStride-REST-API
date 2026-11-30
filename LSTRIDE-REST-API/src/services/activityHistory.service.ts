
import { prisma } from "../lib/prisma";
import type { CreateActivityHistoryData } from "../model/activityHistory.model";

export const createActivityHistories = async ( userId: string, activities: CreateActivityHistoryData[] ) => {
  return prisma.$transaction(
    activities.map((activity) =>
      prisma.activityHistory.create({
        data: { userId, ...activity
    },}))
  );
};
