import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { searchFlight } from "../../../repositories/flight";
import type { SearchFlightRequest, SearchFlightResult } from "shared";

function useSearchFlight(
  options: UseMutationOptions<
    SearchFlightResult,
    Error,
    SearchFlightRequest
  > = {}
) {
  return useMutation({
    mutationFn: searchFlight,
    ...options,
  });
}

export default useSearchFlight;
