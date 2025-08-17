export const RepositoryErrorType = {
  NOT_FOUND: "NOT_FOUND",
  DATA_ACCESS_ERROR: "DATA_ACCESS_ERROR",
} as const;

export type RepositoryErrorType =
  (typeof RepositoryErrorType)[keyof typeof RepositoryErrorType];

export class RepositoryError extends Error {
  readonly type: RepositoryErrorType;
  constructor(message: string, type: RepositoryErrorType) {
    super(message);
    this.name = "RepositoryError";
    this.type = type;
  }
}
export default RepositoryError;
