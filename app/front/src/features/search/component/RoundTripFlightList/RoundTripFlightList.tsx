import { useState, type FC } from "react";
import type { Flight, SearchFlightRequest, SearchFlightResult } from "shared";
import OneWayFlightList from "../OneWayFlightList/OneWayFlightList";
import { Typography } from "@mui/material";
import type { UseMutationResult } from "@tanstack/react-query";
import SelectedFlightCard from "./SelectedFlightCard/SelectedFlightCard";

const DEPARTURE_FLIGHT_LIST_TITLE = "Departure Flights";
const RETURN_FLIGHT_LIST_TITLE = "Return Flights";

type RoundTripFlightListProps = {
  departureSearchMutation: UseMutationResult<
    SearchFlightResult,
    Error,
    SearchFlightRequest
  >;
  returnSearchMutation: UseMutationResult<
    SearchFlightResult,
    Error,
    SearchFlightRequest
  >;
  onTripSelect: (outboundFlight: Flight, returnFlight: Flight) => void;
  onOutboundPageChange: (
    _event: React.ChangeEvent<unknown>,
    newPage: number
  ) => void;
  onReturnPageChange: (
    _event: React.ChangeEvent<unknown>,
    newPage: number
  ) => void;
};

const RoundTripFlightList: FC<RoundTripFlightListProps> = ({
  departureSearchMutation,
  returnSearchMutation,
  onTripSelect,
  onOutboundPageChange,
  onReturnPageChange,
}) => {
  const [selectedOutboundFlight, setSelectedOutboundFlight] =
    useState<Flight | null>(null);

  const {
    isPending: outboundIsPending,
    error: outboundError,
    data: outboundSearchResult,
  } = departureSearchMutation;
  const {
    isPending: returnIsPending,
    error: returnError,
    data: returnSearchResult,
  } = returnSearchMutation;

  return (
    <>
      {!selectedOutboundFlight ? (
        <>
          <OneWayFlightList
            title={DEPARTURE_FLIGHT_LIST_TITLE}
            isLoading={outboundIsPending}
            searchError={outboundError}
            searchResult={outboundSearchResult}
            onFlightSelect={(flight) => setSelectedOutboundFlight(flight)}
            onPageChange={onOutboundPageChange}
          />
        </>
      ) : (
        <>
          <Typography variant="h4">{RETURN_FLIGHT_LIST_TITLE}</Typography>
          <SelectedFlightCard
            flight={selectedOutboundFlight}
            onDeleteSelection={() => setSelectedOutboundFlight(null)}
          />
          <OneWayFlightList
            isLoading={returnIsPending}
            searchError={returnError}
            searchResult={returnSearchResult}
            onFlightSelect={(returnFlight) =>
              onTripSelect(selectedOutboundFlight, returnFlight)
            }
            onPageChange={onReturnPageChange}
          />
        </>
      )}
    </>
  );
};

export default RoundTripFlightList;
