import type { Request } from "express";

type PaginationOptions = {
  defaultLimit?: number;
  maxLimit?: number;
  floorLimit?: boolean;
  floorStart?: boolean;
};

export const getPagination = (
  query: Request["query"],
  { defaultLimit = 20, maxLimit = 100, floorLimit = false, floorStart = false }: PaginationOptions = {},
) => {
  const rawLimit = Number(query.limit) || defaultLimit;
  const rawStart = Number(query.start) || 0;
  const limit = floorLimit ? Math.floor(rawLimit) : rawLimit;
  const start = floorStart ? Math.floor(rawStart) : rawStart;

  return {
    limit: Math.min(Math.max(limit, 1), maxLimit),
    start: Math.max(start, 0),
  };
};
