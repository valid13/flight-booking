import { type FC } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import { type SubmitHandler, type UseFormReturn } from "react-hook-form";
import type { BookingTripForm } from "../../form";
import { AirportShuttle } from "@mui/icons-material";

const LABELS = {
  firstName: "First Name",
  lastName: "Last Name",
  email: "Email",
  phone: "Phone Number (optional)",
  book: "Book Flight",
};

interface BookingFormProps
  extends Omit<
    React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLFormElement>,
      HTMLFormElement
    >,
    "onSubmit"
  > {
  onSubmit: SubmitHandler<BookingTripForm>;
  bookingForm: UseFormReturn<BookingTripForm>;
}

const BookingForm: FC<BookingFormProps> = ({
  bookingForm,
  onSubmit,
  ...props
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = bookingForm;
  return (
    <form {...props} onSubmit={handleSubmit(onSubmit)}>
      <TextField
        {...register("firstName")}
        required
        error={!!errors?.firstName}
        helperText={errors?.firstName?.message}
        label={LABELS.firstName}
        variant="outlined"
        fullWidth
        margin="normal"
      />
      <TextField
        {...register("lastName")}
        required
        error={!!errors?.lastName}
        helperText={errors?.lastName?.message}
        label={LABELS.lastName}
        variant="outlined"
        fullWidth
        margin="normal"
      />
      <TextField
        {...register("email")}
        required
        error={!!errors?.email}
        helperText={errors?.email?.message}
        label={LABELS.email}
        variant="outlined"
        fullWidth
        margin="normal"
      />
      <TextField
        {...register("phone")}
        error={!!errors?.phone}
        helperText={errors?.phone?.message}
        label={LABELS.phone}
        variant="outlined"
        fullWidth
        margin="normal"
      />
      <Button
        type="submit"
        endIcon={<AirportShuttle />}
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
      >
        {LABELS.book}
      </Button>
    </form>
  );
};

export default BookingForm;
