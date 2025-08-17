import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";

import "./searchFlight.css";
import {
  convertSearchFlightFormToRequest,
  DEFAULT_VALUES,
  searchFormSchema,
  type SearchFlightForm,
} from "./form";

import useSearchFlight from "./hooks/useSearchFlight";
import OneWayFlightList from "./component/OneWayFlightList/OneWayFlightList";
import SearchForm from "./component/SearchForm/SearchForm";
import RoundTripFlightList from "./component/RoundTripFlightList/RoundTripFlightList";

const DEFAULT_PAGE = 1;
const DESCRIPTION = "Book your flights easily and quickly.";

const SearchFlight = () => {
  const navigate = useNavigate();

  const searchForm = useForm<SearchFlightForm>({
    defaultValues: DEFAULT_VALUES,
    resolver: zodResolver(searchFormSchema),
  });
  const { getValues, watch } = searchForm;

  const departureSearchMutation = useSearchFlight();
  const returnSearchMutation = useSearchFlight();

  const mutateDeparture = (input: SearchFlightForm, page: number) => {
    const request = convertSearchFlightFormToRequest(input, page);
    departureSearchMutation.mutate(request);
  };
  const mutateReturn = (input: SearchFlightForm, page: number) => {
    if (!input.returnDate)
      throw new Error("Return date is required for round trip search");
    const request = convertSearchFlightFormToRequest(input, page);
    returnSearchMutation.mutate({
      ...request,
      data: {
        ...request.data,
        source: input.destination,
        destination: input.source,
        departureDate: input.returnDate,
      },
    });
  };

  const handleDeparturePageChange = (
    _event: React.ChangeEvent<unknown>,
    newPage: number
  ) => {
    const input = getValues();
    mutateDeparture(input, newPage);
  };

  const handleReturnPageChange = (
    _event: React.ChangeEvent<unknown>,
    newPage: number
  ) => {
    const input = getValues();
    mutateReturn(input, newPage);
  };

  const onSubmit: SubmitHandler<SearchFlightForm> = (input) => {
    console.log("Search input:", input);
    mutateDeparture(input, DEFAULT_PAGE);
    if (input.tripType === "round-trip") mutateReturn(input, DEFAULT_PAGE);
  };

  return (
    <>
      <h2>Welcome </h2>
      <p>{DESCRIPTION}</p>
      <div className="search-flight-container">
        <SearchForm
          searchForm={searchForm}
          onSubmit={onSubmit}
          onSearchFieldChange={() => departureSearchMutation.reset()}
        />
        {watch("tripType") === "round-trip" ? (
          <RoundTripFlightList
            departureSearchMutation={departureSearchMutation}
            returnSearchMutation={returnSearchMutation}
            onTripSelect={(outboundFlight, returnFlight) =>
              navigate(
                `/booking?outboundId=${outboundFlight.id}&returnId=${returnFlight.id}`
              )
            }
            onOutboundPageChange={handleDeparturePageChange}
            onReturnPageChange={handleReturnPageChange}
          />
        ) : (
          <OneWayFlightList
            isLoading={departureSearchMutation.isPending}
            searchError={departureSearchMutation.error}
            searchResult={departureSearchMutation.data}
            onFlightSelect={(flight) =>
              navigate(`/booking?outboundId=${flight.id}`)
            }
            onPageChange={handleDeparturePageChange}
          />
        )}
      </div>
    </>
  );
};

export default SearchFlight;
