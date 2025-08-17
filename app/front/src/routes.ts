import { createBrowserRouter } from "react-router";
import App from "./App";
import SearchFlight from "./features/search/SearchFlight";
import Booking from "./features/booking/Booking";

const routes = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: SearchFlight,
      },
      { path: "booking", Component: Booking },
    ],
  },
]);
export default routes;
