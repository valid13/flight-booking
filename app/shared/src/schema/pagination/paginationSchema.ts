import { z } from "zod";

export const paginatedRequestSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    pagination: z.object({
      page: z.number().int().min(1).default(1),
      limit: z.number().int().min(1).max(50).default(10),
    }),
    data: dataSchema,
  });

export type PaginatedRequest<T> = {
  pagination: {
    currentPage: number;
    totalPages: number;
    limit: number;
  };
  data: T;
};

export const paginatedResponseSchema = <T extends z.ZodTypeAny>(
  dataSchema: T
) =>
  z.object({
    pagination: z.object({
      currentPage: z.number(),
      totalPages: z.number(),
      limit: z.number(),
    }),
    data: dataSchema,
  });

export type PaginatedResponse<T> = {
  pagination: {
    currentPage: number;
    totalPages: number;
    limit: number;
  };
  data: T;
};
