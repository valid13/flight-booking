import { IconButton, Typography } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";

import "./Booking.css";

import {
  bookingTripFormSchema,
  convertBookingTripFormToRequest,
  DEFAULT_VALUES,
  type BookingTripForm,
} from "./form";
import { useFlight } from "./hooks/useFlight";
import useBooking from "./hooks/useBooking";
import FlightRecap from "./component/FlightRecap/FlightRecap";
import BookingConfirmation from "./component/BookingConfirmation/BookingConfirmation";
import AsyncResource from "../../component/AsyncResource/AsyncResource";
import BookingForm from "./component/BookingForm/BookingForm";

const MISSING_ID_PARAM_ERROR = "Flight ID is required to book a flight.";
const RECAP_TITLE = "Booking Recap for your flight";
const BACK_BUTTON_LABEL = "Back to Search";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const outboundId = searchParams.get("outboundId");
  const returnId = searchParams.get("returnId") || undefined;

  const navigate = useNavigate();
  const bookingForm = useForm<BookingTripForm>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(bookingTripFormSchema),
  });

  const bookingMutation = useBooking();
  const outboundflightQuery = useFlight(outboundId || "");
  const returnflightQuery = useFlight(returnId || "");

  if (!outboundId) return <div>{MISSING_ID_PARAM_ERROR}</div>;

  const onSubmit: SubmitHandler<BookingTripForm> = (input) => {
    const request = convertBookingTripFormToRequest(
      input,
      outboundId,
      returnId
    );
    bookingMutation.mutate(request);
  };
  return (
    <div className="booking-container">
      <IconButton
        sx={{ alignSelf: "start" }}
        onClick={() => navigate(-1)}
        aria-label={BACK_BUTTON_LABEL}
      >
        <ArrowBack />
      </IconButton>
      <Typography variant="h3">{RECAP_TITLE}</Typography>

      <AsyncResource
        isLoading={outboundflightQuery.isLoading}
        error={outboundflightQuery.error}
        data={outboundflightQuery.data}
        render={(flight) => <FlightRecap flight={flight} />}
      />
      <AsyncResource
        isLoading={returnflightQuery.isLoading}
        error={returnflightQuery.error}
        data={returnflightQuery.data}
        render={(flight) => <FlightRecap flight={flight} />}
      />

      {bookingMutation.isIdle && (
        <BookingForm bookingForm={bookingForm} onSubmit={onSubmit} />
      )}

      <AsyncResource
        isLoading={bookingMutation.isPending}
        error={bookingMutation.error}
        data={bookingMutation.data}
        render={() => <BookingConfirmation />}
      />
    </div>
  );
};

export default Booking;
