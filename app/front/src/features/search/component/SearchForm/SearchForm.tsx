import { type FC } from "react";
import DatePickerFormController from "./DatePickerFormController/DatePickerFormController";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import SearchIcon from "@mui/icons-material/Search";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";

import "./SearchForm.css";
import type { SearchFlightForm } from "../../form";
import {
  Controller,
  type SubmitHandler,
  type UseFormReturn,
} from "react-hook-form";

import SelectFormController from "./SelectFormController/SelectFormController";

const LABELS = {
  search: "Search",
  departureDate: "Departure Date",
  returnDate: "Return Date",
  source: "Leaving from",
  destination: "Going to",
  roundTrip: "Round Trip",
  sortBy: "Sort By",
  sortOrder: "Sort Order",
};

const SORT_BY: { value: SearchFlightForm["sortBy"]; label: string }[] = [
  { value: "price", label: "Price" },
  { value: "departureTime", label: "Departure Time" },
  { value: "arrivalTime", label: "Arrival Time" },
];

const SORT_ORDER: { value: SearchFlightForm["sortOrder"]; label: string }[] = [
  { value: "asc", label: "Ascending" },
  { value: "desc", label: "Descending" },
];

interface SearchFormProps
  extends Omit<
    React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLFormElement>,
      HTMLFormElement
    >,
    "onSubmit"
  > {
  onSubmit: SubmitHandler<SearchFlightForm>;
  onSearchFieldChange?: (form: SearchFlightForm) => void;
  searchForm: UseFormReturn<SearchFlightForm>;
}

const SearchForm: FC<SearchFormProps> = ({
  searchForm,
  onSubmit,
  onSearchFieldChange,
  ...props
}) => {
  const {
    watch,
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = searchForm;
  console.log("errors", errors);
  return (
    <form
      {...props}
      className="search-flight-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="search-flight-form-main-inputs">
        <DatePickerFormController
          name="departureDate"
          label={LABELS.departureDate}
          control={control}
          onChange={() => onSearchFieldChange?.(searchForm.getValues())}
          error={!!errors.departureDate}
          errorMessage={errors.departureDate?.message}
        />
        {watch("tripType") === "round-trip" && (
          <DatePickerFormController
            name="returnDate"
            label={LABELS.returnDate}
            control={control}
            onChange={() => onSearchFieldChange?.(searchForm.getValues())}
            error={!!errors.returnDate}
            errorMessage={errors.returnDate?.message}
          />
        )}
        <TextField
          {...register("source")}
          required
          onChange={() => onSearchFieldChange?.(searchForm.getValues())}
          error={!!errors.source}
          helperText={errors.source ? errors.source.message : ""}
          label={LABELS.source}
          variant="outlined"
        />
        <TextField
          {...register("destination")}
          required
          onChange={() => onSearchFieldChange?.(searchForm.getValues())}
          error={!!errors.destination}
          helperText={errors.destination ? errors.destination.message : ""}
          label={LABELS.destination}
          variant="outlined"
        />
        <Controller
          name="tripType"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              {...field}
              control={<Switch />}
              label={LABELS.roundTrip}
              onChange={(_, checked) => {
                field.onChange(checked ? "round-trip" : "one-way");
                searchForm.resetField("returnDate");
                onSearchFieldChange?.(searchForm.getValues());
              }}
            />
          )}
        />
      </div>

      <div className="search-flight-form-options-inputs">
        <SelectFormController
          name="sortBy"
          label={LABELS.sortBy}
          control={control}
        >
          {SORT_BY.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </SelectFormController>
        {/* TODO Create custom component for sort order */}

        <SelectFormController
          name="sortOrder"
          label={LABELS.sortOrder}
          control={control}
        >
          {SORT_ORDER.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </SelectFormController>
      </div>
      <Button
        type="submit"
        endIcon={<SearchIcon />}
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
      >
        {LABELS.search}
      </Button>
    </form>
  );
};

export default SearchForm;
