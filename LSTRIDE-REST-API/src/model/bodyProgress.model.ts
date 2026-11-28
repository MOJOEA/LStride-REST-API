import { Prisma } from "@prisma/client";

export const bodyProgressSelect = {
  id: true,
  userId: true,
  weight: true,
  height: true,
  photo: true,
  recordedAt: true,
} satisfies Prisma.BodyProgressSelect;

export type datatype = {
  weight?: number;
  height?: number;
  photo?: string;
  recordedAt?: string;
};