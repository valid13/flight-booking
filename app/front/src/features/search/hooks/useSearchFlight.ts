import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { searchFlight } from "../../../repositories/flight";
import type { SearchFlightRequest, SearchFlightResult } from "shared";

function useSearchFlight(
  options: UseMutationOptions<
    SearchFlightResult,
    Error, // TODO: Define a specific error type
    SearchFlightRequest
  > = {}
) {
  return useMutation({
    mutationFn: searchFlight,
    ...options,
  });
}

export default useSearchFlight;
