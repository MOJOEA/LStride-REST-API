// SelectModel
// Activity history currently returns the Prisma create result without a custom selection.

// datatypeModel
export type CreateActivityHistoryData = {
  exerciseId: string; 
  sets: number; 
  reps: number
  weight?: number | null;
};

