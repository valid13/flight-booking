import express from "express";
import {
  Flight,
  SearchFlightRequest,
  searchFlightRequestSchema,
  SearchFlightResult,
} from "shared";

import { validateRequestSchema } from "../middlewares/validateRequestSchema.js";
import { FlightService } from "../services/flight/flightService.js";
import ApiError from "./models/apiError.js";

const router = express.Router();
const flightService = new FlightService();

router.get<{ id: string }, Flight>("/:id", async (req, res) => {
  const id = req.params.id;
  if (!id) throw new ApiError("Flight ID is required", 400);
  const flight = await flightService.findById(id);
  res.json(flight);
});

router.get<{ id: string }, Flight[]>("/", async (req, res) => {
  const flights = await flightService.findAll();
  res.json(flights);
});

router.post<{}, SearchFlightResult, SearchFlightRequest>(
  "/search",
  validateRequestSchema(searchFlightRequestSchema),
  async (req, res, _) => {
    const { data, pagination } = searchFlightRequestSchema.parse(req.body);
    const { sortBy, sortOrder, departureDate, destination, source } = data;
    const { limit, page } = pagination;
    const searchParams = {
      departureDate,
      destination,
      source,
    };
    const searchedFlight = await flightService.search(
      sortBy,
      sortOrder,
      searchParams
    );
    const totalFlights = searchedFlight.length;
    const totalPages = Math.ceil(totalFlights / limit);
    const currentPage = Math.max(1, Math.min(page, totalPages));
    const startIdx = (currentPage - 1) * limit;
    const endIdx = startIdx + limit;
    const paginatedFlights = searchedFlight.slice(startIdx, endIdx);

    const response: SearchFlightResult = {
      pagination: {
        currentPage,
        totalPages,
        limit,
      },
      data: paginatedFlights,
    };
    res.json(response);
  }
);

export default router;
