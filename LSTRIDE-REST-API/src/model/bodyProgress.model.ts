import { Prisma } from "@prisma/client";

// SelectModel
export const bodyProgressSelect = {
  id: true,
  userId: true,
  weight: true,
  height: true,
  photo: true,
  recordedAt: true,
} satisfies Prisma.BodyProgressSelect;

// datatypeModel
export type BodyProgressData = {
  weight?: number;
  height?: number;
  photo?: string;
  recordedAt?: string;
};

// RequiredModel
export type RequiredBodyProgressFields = {
  userId: string;
  recordedAt: Date;
};