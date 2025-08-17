import flightAppLogo from "/flight-app.svg";
import "./App.css";
import { Outlet } from "react-router";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { ThemeProvider } from "@mui/material";
import theme from "./theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "dayjs/locale/ja";

const queryClient = new QueryClient();

const TITLE = "Flight Booking";

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <LocalizationProvider
          dateAdapter={AdapterDayjs}
          dateFormats={{ keyboardDate: "YYYY-MM-DD" }}
        >
          <QueryClientProvider client={queryClient}>
            <header>
              <h1>{TITLE}</h1>
              <img src={flightAppLogo} className="logo" alt="Flight App logo" />
            </header>
            <main>
              <Outlet />
            </main>
          </QueryClientProvider>
        </LocalizationProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
