import { NextFunction, Request, Response } from "express";
import ApiError, { ApiErrorMessage } from "../api/models/apiError.js";

function apiErrorMiddleware<T extends ApiError>(
  error: T,
  request: Request,
  response: Response,
  next: NextFunction
) {
  const status = error.status ? error.status : 500;
  const message =
    status === 500 ? ApiErrorMessage.INTERNAL_SERVER_ERROR : error.message;
  response.status(status).send({ message });
}

export default apiErrorMiddleware;
