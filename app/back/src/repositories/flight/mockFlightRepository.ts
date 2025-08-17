import { Flight } from "shared";
import { FlightRepository } from "./flightRepository.js";
import RepositoryError, {
  RepositoryErrorType,
} from "../models/RepositoryError.js";

export class MockFlightRepository implements FlightRepository {
  async findAll() {
    return mockFlights;
  }
  async findById(id: string) {
    const flight = mockFlights.find((flight) => flight && flight.id === id);
    if (!flight) {
      throw new RepositoryError(
        `Flight with id ${id} not found`,
        RepositoryErrorType.NOT_FOUND
      );
    }
    return flight;
  }
}

const mockFlights = generateMockFlights(50);
/**
 * Generate Random values for mock flight data
 * @returns {Array} Array of mock flights
 */
function generateRandomMockFlights(count = 50): Flight[] {
  const start = new Date("2025-01-01T00:00:00Z"); // arbitrary start date in 2025
  const end = new Date("2025-12-30T23:59:59Z"); // arbitrary end date in 2025
  const airlines = [
    "Air France",
    "Delta",
    "Lufthansa",
    "Emirates",
    "Qatar Airways",
    "United",
    "American Airlines",
    "KLM",
    "British Airways",
    "Singapore Airlines",
  ];
  const airports = [
    "JFK",
    "LAX",
    "CDG",
    "LHR",
    "DXB",
    "SIN",
    "AMS",
    "FRA",
    "DOH",
    "ORD",
  ];
  const flights: Flight[] = [];
  for (let i = 0; i < count; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const flightNumber = `${airline.slice(0, 2).toUpperCase()}${1000 + i}`;

    const departureTime = Math.floor(
      start.getTime() + Math.random() * (end.getTime() - start.getTime())
    );
    const arrivalTime =
      departureTime + (1 + Math.floor(Math.random() * 8)) * 3600 * 1000;
    const price = Number((100 + Math.random() * 400).toFixed(2));

    const sourceIdx = Math.floor(Math.random() * airports.length);
    const source = airports[sourceIdx];
    // Filter out the source airport for destination choices
    const possibleDestinations = airports.filter((a) => a !== source);
    const destination =
      possibleDestinations[
        Math.floor(Math.random() * possibleDestinations.length)
      ];

    flights.push({
      id: `mock-${i + 1}`,
      airline,
      flightNumber,
      departureTime,
      arrivalTime,
      source,
      destination,
      price,
    });
  }
  return flights;
}

/**
 * Generate values for mock flight data
 * @returns {Array} Array of mock flights
 */
function generateMockFlights(count = 50): Flight[] {
  const airlines = [
    "Air France",
    "Delta",
    "Lufthansa",
    "Emirates",
    "Qatar Airways",
    "United",
    "American Airlines",
    "KLM",
    "British Airways",
    "Singapore Airlines",
  ];
  const flights: Flight[] = [];
  for (let i = 0; i < count; i += 2) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const flightNumber = `${airline.slice(0, 2).toUpperCase()}${1000 + i}`;

    const departureTime = 1754044800000 + i * 60000; // 2025-08-01T08:XX:XXZ
    const arrivalTime = 1754080800000 + i * 60000; // 2025-08-01T18:XX:XXZ
    const price = Number((100 + Math.random() * 400).toFixed(2));

    const source = "JFK";
    const destination = "CDG";

    flights.push({
      id: `mock-${i + 1}`,
      airline,
      flightNumber,
      departureTime,
      arrivalTime,
      source,
      destination,
      price,
    });

    // Return flight (one week later, swap source/destination)
    const returnDepartureTime = departureTime + 7 * 24 * 60 * 60 * 1000; // + 1 week
    const returnArrivalTime = arrivalTime + 7 * 24 * 60 * 60 * 1000; // + 1 week
    const returnFlightNumber = `${airline.slice(0, 2).toUpperCase()}${1000 + i}`;

    flights.push({
      id: `mock-return-${i + 2}`,
      airline,
      flightNumber: `${returnFlightNumber}`,
      departureTime: returnDepartureTime,
      arrivalTime: returnArrivalTime,
      source: destination,
      destination: source,
      price,
    });
  }
  return flights;
}
