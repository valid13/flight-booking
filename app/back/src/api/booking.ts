import express from "express";
import { BookingRequest, BookingResult, bookingSchema } from "shared";

import { validateRequestSchema } from "../middlewares/validateRequestSchema.js";
import { FlightService } from "../services/flight/flightService.js";
import ApiError from "./models/apiError.js";

const router = express.Router();

const flightService = new FlightService();

router.post<{}, BookingResult, BookingRequest>(
  "/",
  validateRequestSchema(bookingSchema),
  async (req, res, _) => {
    const booking = req.body;
    if (!booking) throw new ApiError("Booking information are required", 400);
    if (!booking.outboundFlightId)
      throw new ApiError("Outbound Flight ID is required", 400);
    flightService.findById(booking.outboundFlightId);
    if (booking.returnFlightId) flightService.findById(booking.returnFlightId);
    // no need for booking service because no actual booking is made

    res.json(req.body);
  }
);

export default router;
