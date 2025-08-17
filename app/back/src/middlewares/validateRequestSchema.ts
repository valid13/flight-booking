import { Request, Response, NextFunction } from "express";
import { ZodObject, ZodError } from "zod";
import ApiError, { ApiErrorMessage } from "../api/models/apiError.js";

export const validateRequestSchema = (schema: ZodObject) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse(req.body);
      next();
    } catch (error: unknown) {
      if (error instanceof ZodError)
        throw new ApiError(ApiErrorMessage.BAD_REQUEST, 400);

      throw new ApiError(ApiErrorMessage.INTERNAL_SERVER_ERROR, 500);
    }
  };
};
