import { Card, CardContent, Typography, type CardProps } from "@mui/material";
import dayjs from "dayjs";
import type { FC } from "react";
import type { Flight } from "shared";

const FLIGHT_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

const SOURCE_LABEL = "From";
const DESTINATION_LABEL = "To";
const DEPARTURE_LABEL = "Departure";
const ARRIVAL_LABEL = "Arrival";
const PRICE_LABEL = "Price";

type FlightRecapProps = {
  flight: Flight;
} & CardProps;

// Note: Visualy similar to FlightCard, but used in a different context (booking recap)
// Created another component to avoid confusion and maintain separation of concerns.
const FlightRecap: FC<FlightRecapProps> = ({ flight, ...cardProps }) => {
  const {
    id,
    airline,
    arrivalTime,
    departureTime,
    destination,
    source,
    flightNumber,
    price,
  } = flight;
  return (
    <Card {...cardProps} key={id}>
      <CardContent>
        <Typography variant="h4">
          {airline} - {flightNumber}
        </Typography>
        <Typography>
          {SOURCE_LABEL}: {source} {DESTINATION_LABEL}: {destination}
        </Typography>
        <Typography>
          {DEPARTURE_LABEL}: {dayjs(departureTime).format(FLIGHT_DATE_FORMAT)}
        </Typography>
        <Typography>
          {ARRIVAL_LABEL}: {dayjs(arrivalTime).format(FLIGHT_DATE_FORMAT)}
        </Typography>
        <Typography>
          {PRICE_LABEL}: ${price.toFixed(2)}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default FlightRecap;
