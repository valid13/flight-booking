import type { FC } from "react";
import type { Flight } from "shared";
import "./FlightList.css";
import FlightCard from "../FlightCard/FlightCard";

type FlightListProps = {
  flightList: Flight[];
  onFlightSelect: (flight: Flight) => void; // TODO: use context ?
};

const NO_FLIGHT_MESSAGE = "No flights found.";
const FlightList: FC<FlightListProps> = ({ flightList, onFlightSelect }) => {
  if (flightList.length === 0)
    return (
      <div className="flight-list-container">
        <p>{NO_FLIGHT_MESSAGE}</p>
      </div>
    );
  return (
    <div className="flight-list-container">
      {flightList.map((flight) => (
        <FlightCard
          key={flight.id}
          flight={flight}
          onFlightSelect={onFlightSelect}
        />
      ))}
    </div>
  );
};

export default FlightList;
