import { Flight } from "shared/dist/schema/flight/flightSchema.js";

import { MockFlightRepository } from "../../repositories/flight/mockFlightRepository.js";

type SortBy = keyof Pick<Flight, "departureTime" | "arrivalTime" | "price">;
type SortOrder = "asc" | "desc";

type SearchParams = {
  departureDate?: Date;
  source?: string;
  destination?: string;
};
export class FlightService {
  constructor(private readonly flightRepository = new MockFlightRepository()) {}
  async findAll(
    sortBy?: SortBy,
    sortOrder: SortOrder = "asc"
  ): Promise<Flight[]> {
    const flights = await this.flightRepository.findAll();
    if (!sortBy) return flights;
    flights.sort((a, b) =>
      sortOrder === "asc"
        ? a[sortBy] > b[sortBy]
          ? 1
          : -1
        : a[sortBy] < b[sortBy]
          ? 1
          : -1
    );
    return flights;
  }
  async search(
    sortBy?: SortBy,
    sortOrder: SortOrder = "asc",
    searchParams: SearchParams = {}
  ): Promise<Flight[]> {
    const flights = await this.findAll(sortBy, sortOrder);
    if (!searchParams) return flights;
    const searchedFlights = flights.filter((flight) =>
      this.matchesSearch(flight, searchParams)
    );
    return searchedFlights;
  }

  async findById(id: string): Promise<Flight> {
    return this.flightRepository.findById(id);
  }

  private matchesSearch(flight: Flight, params: SearchParams): boolean {
    const { departureDate, source, destination } = params;

    if (
      departureDate &&
      new Date(flight.departureTime).toDateString() !==
        departureDate.toDateString()
    )
      return false;
    if (source && !flight.source.toLowerCase().includes(source.toLowerCase()))
      return false;
    if (
      destination &&
      !flight.destination.toLowerCase().includes(destination.toLowerCase())
    )
      return false;
    return true;
  }
}
