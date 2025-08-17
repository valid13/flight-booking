import { Flight } from "shared/dist/schema/flight/flightSchema.js";

export interface FlightRepository {
  findAll(): Promise<Flight[]>;
  findById(id: string): Promise<Flight>;
}
