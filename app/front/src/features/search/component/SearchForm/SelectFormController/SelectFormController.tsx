import { FormHelperText, Select } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { useId } from "react";
import {
  Controller,
  type ControllerProps,
  type FieldValues,
} from "react-hook-form";

type SelectFormControllerProps<T extends FieldValues> = Omit<
  ControllerProps<T>,
  "render"
> & {
  error?: boolean;
  errorMessage?: string;
  label?: string;
  format?: string;
  children: React.ReactNode;
};

function SelectFormController<T extends FieldValues>({
  label,
  error,
  errorMessage,
  children,
  ...props
}: SelectFormControllerProps<T>) {
  const labelId = useId();
  const helperId = useId();

  return (
    <Controller
      {...props}
      render={({ field }) => (
        <FormControl error={!!error}>
          <InputLabel id={labelId}>{label}</InputLabel>
          <Select
            {...field}
            labelId={labelId}
            label={label}
            inputProps={{
              "aria-invalid": !!error,
              "aria-describedby": helperId,
            }}
          >
            {children}
          </Select>
          <FormHelperText id={helperId} color="error">
            {errorMessage}{" "}
          </FormHelperText>
        </FormControl>
      )}
    />
  );
}

export default SelectFormController;
