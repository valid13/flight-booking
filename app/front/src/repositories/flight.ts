import {
  flightSchema,
  searchFlightResultSchema,
  type SearchFlightRequest,
} from "shared/dist/schema/flight/flightSchema";

const API_URL = `${import.meta.env.VITE_API_URL}/flights`;

export const searchFlight = async (searchData: SearchFlightRequest) => {
  const response = await fetch(`${API_URL}/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(searchData),
  });

  const data = await response.json();
  return searchFlightResultSchema.parse(data);
};

export const getFlight = async (id: string) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  return flightSchema.parse(data);
};

export default { searchFlight, getFlight };
