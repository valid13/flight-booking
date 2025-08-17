import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import {
  Controller,
  type ControllerProps,
  type FieldValues,
} from "react-hook-form";

type DatePickerFormControllerProps<T extends FieldValues> = Omit<
  ControllerProps<T>,
  "render"
> & {
  onChange?: (date: string | null) => void;
  error?: boolean;
  errorMessage?: string;
  label?: string;
  format?: string;
};

const DEFAULT_FORMAT = "YYYY-MM-DD";

function DatePickerFormController<T extends FieldValues>({
  error,
  errorMessage,
  label,
  format = DEFAULT_FORMAT,
  onChange,
  ...props
}: DatePickerFormControllerProps<T>) {
  return (
    <Controller
      {...props}
      render={({ field }) => (
        <DatePicker
          {...field}
          slotProps={{
            textField: {
              error: error,
              helperText: errorMessage,
              required: true,
            },
          }}
          label={label}
          onChange={(date) => {
            field.onChange(date ? date.format(format) : "");
            if (onChange) onChange(date ? date.format(format) : "");
          }}
          value={field.value ? dayjs(field.value) : null}
        />
      )}
    />
  );
}

export default DatePickerFormController;
