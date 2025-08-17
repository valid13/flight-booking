import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getFlight } from "../../../repositories/flight";
import type { Flight } from "shared/dist/schema/flight/flightSchema";

export function useFlight(
  id: string,
  options?: UseQueryOptions<Flight, Error, Flight, [string, string]>
) {
  return useQuery({
    queryKey: ["flight", id],
    queryFn: () => getFlight(id),
    enabled: !!id,
    ...options,
  });
}
