import { z } from "zod";

export const passengerSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.email(),
  phone: z.string().max(15).optional(),
});

export type Passenger = z.input<typeof passengerSchema>;

export const bookingSchema = z.object({
  outboundFlightId: z.string(),
  returnFlightId: z.string().optional(),
  passenger: passengerSchema,
});

export type BookingRequest = z.input<typeof bookingSchema>;
export type BookingResult = BookingRequest;
