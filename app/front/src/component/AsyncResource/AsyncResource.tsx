import CircularProgress from "@mui/material/CircularProgress";
import type { ReactNode } from "react";
import RequestErrorMessage from "../RequestError/RequestError";

type AsyncResourceProps<T, E> = {
  isLoading: boolean;
  error: E | null;
  data: T | undefined;
  render: (data: T) => ReactNode;
};

const AsyncResource = <T, E>({
  isLoading,
  error,
  data,
  render,
}: AsyncResourceProps<T, E>) => {
  if (isLoading) return <CircularProgress />;
  if (error) return <RequestErrorMessage errorMessage={`${error}`} />;
  if (data) return <>{render(data)}</>;
  return null;
};

export default AsyncResource;
