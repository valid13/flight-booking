import { bookingSchema, type BookingRequest } from "shared";

const API_URL = `${import.meta.env.VITE_API_URL}/bookings`;

export const createBooking = async (booking: BookingRequest) => {
  const response = await fetch(`${API_URL}/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(booking),
  });

  const data = await response.json();
  return bookingSchema.parse(data);
};

export default { createBooking };
