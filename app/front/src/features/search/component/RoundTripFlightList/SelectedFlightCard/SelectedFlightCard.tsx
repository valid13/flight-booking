import { type FC } from "react";
import type { Flight } from "shared";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Typography,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import dayjs from "dayjs";

const FLIGHT_DATE_FORMAT = "YYYY-MM-DD HH:mm:ss";

const SELECTED_OUTBOUND = {
  title: "Selected Outbound Flight",
  action: "Clear Selection",
  source: "From",
  destination: "To",
  departure: "Departure",
  arrival: "Arrival",
  price: "Price",
};

type SelectedFlightListProps = {
  flight: Flight | null;
  onDeleteSelection: () => void;
};

const SelectedFlightCard: FC<SelectedFlightListProps> = ({
  flight,
  onDeleteSelection,
}) => {
  const {
    departureTime,
    arrivalTime,
    destination,
    source,
    price,
    airline,
    flightNumber,
  } = flight || {};
  return (
    <Card>
      <CardHeader
        title={SELECTED_OUTBOUND.title}
        action={
          <Button
            aria-label="delete"
            startIcon={<Delete />}
            onClick={onDeleteSelection}
          >
            {SELECTED_OUTBOUND.action}
          </Button>
        }
      />
      <CardContent>
        <Typography variant="h4">
          {airline} -{flightNumber}
        </Typography>
        <Typography>
          {SELECTED_OUTBOUND.source}: {source}
          {SELECTED_OUTBOUND.destination}:{destination}
        </Typography>
        <Typography>
          {SELECTED_OUTBOUND.departure}:
          {dayjs(departureTime).format(FLIGHT_DATE_FORMAT)}
        </Typography>
        <Typography>
          {SELECTED_OUTBOUND.arrival}:
          {dayjs(arrivalTime).format(FLIGHT_DATE_FORMAT)}
        </Typography>
        <Typography>
          {SELECTED_OUTBOUND.price}: ${price?.toFixed(2)}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SelectedFlightCard;
