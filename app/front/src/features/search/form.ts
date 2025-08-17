import type { SearchFlightRequest } from "shared/dist/schema/flight/flightSchema";
import { z } from "zod";

export const searchFormSchema = z
  .object({
    source: z.string().max(3),
    destination: z.string().max(3),
    tripType: z.enum(["one-way", "round-trip"]),
    departureDate: z.iso.date(),
    returnDate: z.iso.date().optional(),
    sortBy: z.enum(["price", "departureTime", "arrivalTime"]).optional(),
    sortOrder: z.enum(["asc", "desc"]).optional(),
  })
  .refine((data) => !data.returnDate || data.returnDate > data.departureDate, {
    message: "returnDate must be after departureDate",
    path: ["returnDate"],
  });
export type SearchFlightForm = z.infer<typeof searchFormSchema>;
export const DEFAULT_VALUES: SearchFlightForm = {
  tripType: "one-way",
  source: "",
  destination: "",
  departureDate: "",
  sortBy: "price",
  sortOrder: "asc",
};

export const convertSearchFlightFormToRequest = (
  form: SearchFlightForm,
  page: number
): SearchFlightRequest => {
  const defaultLimit = 5;
  return {
    data: {
      source: form.source,
      destination: form.destination,
      departureDate: form.departureDate,
      sortBy: form.sortBy,
      sortOrder: form.sortOrder,
    },
    pagination: { page: page, limit: defaultLimit },
  };
};
