import type { FC } from "react";

const LABELS = {
  confirmed: "Booking Confirmed!",
  success: "Your flight has been successfully booked.",
};

type BookingConfirmationProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;
const BookingConfirmation: FC<BookingConfirmationProps> = (props) => {
  return (
    <div {...props}>
      <h4>{LABELS.confirmed}</h4>
      <p>{LABELS.success}</p>
    </div>
  );
};

export default BookingConfirmation;
