import { Request, Response } from "express";

import {
  UserRole,
  UserStatus,
  ClubRole,
  ClubJoinPolicy,
  Visibility,
  ReportStatus,
  ReportType,
  NotificationType,
  ChatType,
} from "@prisma/client";

export const getTypesController = async ( _req: Request, res: Response ) => {
  try {
    res.status(200).json({
      data: {
      enums: {
        userRole: Object.values(UserRole),
        userStatus: Object.values(UserStatus),
        clubRole: Object.values(ClubRole),
        clubJoinPolicy: Object.values(ClubJoinPolicy),
        visibility: Object.values(Visibility),
        reportStatus: Object.values(ReportStatus),
        reportType: Object.values(ReportType),
        notificationType: Object.values(NotificationType),
        chatType: Object.values(ChatType),
      },

      exercise: {
        force: ["static", "pull", "push"],

        level: [
          "beginner",
          "intermediate",
          "expert",
        ],

        mechanic: [
          "isolation",
          "compound",
        ],

        equipment: [
          "medicine ball",
          "dumbbell",
          "body only",
          "bands",
          "kettlebells",
          "foam roll",
          "cable",
          "machine",
          "barbell",
          "exercise ball",
          "e-z curl bar",
          "other",
        ],

        muscles: [
          "abdominals",
          "abductors",
          "adductors",
          "biceps",
          "calves",
          "chest",
          "forearms",
          "glutes",
          "hamstrings",
          "lats",
          "lower back",
          "middle back",
          "neck",
          "quadriceps",
          "shoulders",
          "traps",
          "triceps",
        ],

        category: [
          "powerlifting",
          "strength",
          "stretching",
          "cardio",
          "olympic weightlifting",
          "strongman",
          "plyometrics",
        ],
      },
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve types",
    });
  }
};
