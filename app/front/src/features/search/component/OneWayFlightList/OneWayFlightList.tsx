import type { FC } from "react";
import type { Flight, SearchFlightResult } from "shared";
import "./OneWayFlightList.css";
import FlightCard from "../FlightCard/FlightCard";
import AsyncResource from "../../../../component/AsyncResource/AsyncResource";
import Pagination from "@mui/material/Pagination";
import { Typography } from "@mui/material";

const NO_FLIGHT_MESSAGE = "No flights found.";

type OneWayFlightListProps = {
  title?: string;
  isLoading: boolean;
  searchError: Error | null;
  searchResult: SearchFlightResult | undefined;
  onFlightSelect: (flight: Flight) => void; // TODO: use context ?
  onPageChange: (_event: React.ChangeEvent<unknown>, newPage: number) => void;
};

const OneWayFlightList: FC<OneWayFlightListProps> = ({
  title,
  isLoading,
  searchError,
  searchResult,
  onFlightSelect,
  onPageChange,
}) => {
  return (
    <AsyncResource
      isLoading={isLoading}
      error={searchError?.message}
      data={searchResult}
      render={({ data, pagination }) => (
        <div className="one-way-flight-list-container">
          {title && <Typography variant="h3">{title}</Typography>}
          <div className="one-way-flight-list-data">
            {data.length === 0 ? (
              <p>{NO_FLIGHT_MESSAGE}</p>
            ) : (
              data.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  onFlightSelect={onFlightSelect}
                />
              ))
            )}
          </div>
          <Pagination
            count={pagination?.totalPages || 1}
            page={pagination.currentPage || 1}
            onChange={onPageChange}
          />
        </div>
      )}
    />
  );
};

export default OneWayFlightList;
