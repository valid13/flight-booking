export const ApiErrorMessage = {
  NOT_FOUND: "Resource not found",
  BAD_REQUEST: "Bad request, please check your input",
  INTERNAL_SERVER_ERROR: "Something went wrong, try again later",
} as const;

export type ApiErrorMessageType =
  (typeof ApiErrorMessage)[keyof typeof ApiErrorMessage];

export class ApiError extends Error {
  status: number;
  constructor(message: ApiErrorMessageType | string, status: number = 500) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export default ApiError;
