import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import type { BookingRequest, BookingResult } from "shared";
import { createBooking } from "../../../repositories/booking";

function useBooking(
  options: UseMutationOptions<BookingResult, Error, BookingRequest> = {}
) {
  return useMutation({
    mutationFn: createBooking,
    ...options,
  });
}

export default useBooking;
