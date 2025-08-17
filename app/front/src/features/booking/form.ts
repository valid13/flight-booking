import type { BookingRequest } from "shared";
import { z } from "zod";

const intlPhoneRegex = /^\+\d{1,3}[- ]?\d{1,14}$/; // e.g. +81 9012345678 or +819012345678

export const bookingTripFormSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.email(),
  phone: z
    .string()
    .max(15)
    .optional()
    .refine((val) => !val || intlPhoneRegex.test(val), {
      message:
        "Phone number must be in international format (e.g. +81 9012345678)",
    }),
});

export type BookingTripForm = z.infer<typeof bookingTripFormSchema>;
export const DEFAULT_VALUES: BookingTripForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

export const convertBookingTripFormToRequest = (
  form: BookingTripForm,
  outboundId: string,
  returnId?: string
): BookingRequest => {
  const { firstName, email, lastName, phone } = form;
  const request: BookingRequest = {
    outboundFlightId: outboundId,
    passenger: {
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone ? phone : undefined,
    },
  };
  request.returnFlightId = returnId;
  return request;
};
