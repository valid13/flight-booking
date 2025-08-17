import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Typography,
  type CardProps,
} from "@mui/material";
import dayjs from "dayjs";
import type { FC } from "react";
import type { Flight } from "shared";

const FLIGHT_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

const FLIGHT_CARD_LABELS = {
  source: "From",
  destination: "To",
  departure: "Departure",
  arrival: "Arrival",
  price: "Price",
};
const BOOK_BUTTON = "Book Flight";

type FlightCardProps = {
  flight: Flight;
  onFlightSelect: (flight: Flight) => void;
} & CardProps;

const FlightCard: FC<FlightCardProps> = ({
  flight,
  onFlightSelect,
  ...cardProps
}) => {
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
      <CardActionArea onClick={() => onFlightSelect(flight)}>
        <CardContent>
          <Typography variant="h4">
            {airline} - {flightNumber}
          </Typography>
          <Typography>
            {FLIGHT_CARD_LABELS.source}: {source}
            {FLIGHT_CARD_LABELS.destination}: {destination}
          </Typography>
          <Typography>
            {FLIGHT_CARD_LABELS.departure}:
            {dayjs(departureTime).format(FLIGHT_DATE_FORMAT)}
          </Typography>
          <Typography>
            {FLIGHT_CARD_LABELS.arrival}:
            {dayjs(arrivalTime).format(FLIGHT_DATE_FORMAT)}
          </Typography>
          <Typography>
            {FLIGHT_CARD_LABELS.price}: ${price.toFixed(2)}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" onClick={() => onFlightSelect(flight)}>
          {BOOK_BUTTON}
        </Button>
      </CardActions>
    </Card>
  );
};

export default FlightCard;
