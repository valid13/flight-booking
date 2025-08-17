import express from "express";

// import type MessageResponse from "../interfaces/message-response.js";

import flightApi from "./flight.js";
import bookingApi from "./booking.js";

const router = express.Router();

// Health check endpoint
router.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "Flight Booking API is running",
    timestamp: new Date().toISOString(),
  });
});

router.use("/flights", flightApi);
router.use("/bookings", bookingApi);

export default router;
