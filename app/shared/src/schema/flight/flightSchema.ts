import { z } from "zod";
import {
  paginatedRequestSchema,
  paginatedResponseSchema,
} from "../pagination/paginationSchema.js";

export const flightSchema = z.object({
  id: z.string().min(1),
  airline: z.string().min(1),
  flightNumber: z.string().min(1),
  departureTime: z.number().int().min(0),
  arrivalTime: z.number().int().min(0),
  source: z.string().max(3),
  destination: z.string().max(3),
  price: z.number().min(0),
});
export type Flight = z.input<typeof flightSchema>;

export const searchFlightRequestSchema = paginatedRequestSchema(
  z.object({
    source: z.string().max(3),
    destination: z.string().max(3),
    departureDate: z.iso.date().transform((dateString) => new Date(dateString)), // z.iso.date() validates YYYY-MM-DD
    sortBy: z.enum(["price", "departureTime", "arrivalTime"]).optional(),
    sortOrder: z.enum(["asc", "desc"]).optional(),
  })
);
export type SearchFlightRequest = z.input<typeof searchFlightRequestSchema>;

export const searchFlightResultSchema = paginatedResponseSchema(
  z.array(flightSchema)
);
export type SearchFlightResult = z.infer<typeof searchFlightResultSchema>;
