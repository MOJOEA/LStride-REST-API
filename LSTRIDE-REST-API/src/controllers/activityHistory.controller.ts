
import { Request, Response } from "express";
import { createActivityHistories } from "../services/activityHistory.service";

export const createActivityHistoryController = async ( req: Request, res: Response ) => {
  try {    
    const userId = req.user!.id;
    const activities = req.body;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!Array.isArray(activities) || activities.length === 0) {
      return res.status(400).json({
        message: "Activities must be a non-empty array",
      });
    }

    const invalidActivity = activities.some((activity) => {
      return (
        !activity ||
        typeof activity.exerciseId !== "string" ||
        !activity.exerciseId.trim() ||
        !Number.isInteger(activity.sets) ||
        activity.sets <= 0 ||
        !Number.isInteger(activity.reps) ||
        activity.reps <= 0 ||
        (
          activity.weight != null &&
          (
            typeof activity.weight !== "number" ||
            !Number.isFinite(activity.weight) ||
            activity.weight < 0
          )
        )
      );
    });

    if (invalidActivity) {
      return res.status(400).json({
        message: "Invalid activity data",
      });
    }

    const result = await createActivityHistories(
      userId,
      activities
    );

    return res.status(201).json({
      message: "Activity histories created successfully",
      count: result.length,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create activity histories",
    });
  }
};
