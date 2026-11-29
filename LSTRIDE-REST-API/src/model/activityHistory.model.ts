// SelectModel
// Activity history currently returns the Prisma create result without a custom selection.

// datatypeModel
export type CreateActivityHistoryData = RequiredActivityHistoryFields & {
  weight?: number | null;
};

// RequiredModel
export type RequiredActivityHistoryFields = { exerciseId: string; sets: number; reps: number };

