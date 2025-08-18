# Flight App

This project is a monorepo with shared, backend, and frontend packages.

## Getting Started

In the project root, run:

```sh
pnpm i -r
pnpm build
pnpm dev
```

This project requires Node.js and pnpm as the package manager. see root package.json [`package.json`](package.json) for details.

## Manual Testing Notes

> **Note:**  
> For manual testing, the mock backend uses static flight data for predictable results.  
> Half of generated flights have:
>
> - `departureTime` and `arrivalTime` set to **2025-08-01** (with minute increments for each flight).
> - `source` always set to **"JFK"**.
> - `destination` always set to **"CDG"**.

> The other half have are for return flights with:
>
> - `departureTime` and `arrivalTime` set to **2025-08-08** (with minute increments for each flight).
> - `source` always set to **"CDG"**.
> - `destination` always set to **"JFK"**.

> see [`app/back/src/repositories/flight/mockFlightRepository.ts`](app/back/src/repositories/flight/mockFlightRepository.ts) for details.
> This ensures that searching for flights on **2025-02-01** from **JFK** to **CDG** will always return results.

## Testing

> **Note:**  
> Due to time constraints, unit tests and end-to-end tests have not been included in this project.

## Future Improvements

- **Unit Tests:** Implement unit tests for critical components and functions to ensure reliability.
- **End-to-End Tests:** Add end-to-end tests to verify the complete user journey from search to booking.
- **Codesplitting:** Implement code-splitting in the frontend to improve initial load times.
- **Styling Enhancements:** Improve the overall styling and responsiveness of the application.

## Libraries and Dependencies

Below is a list of all libraries used, with a justification for each.

---

### Shared (`app/shared/package.json`)

- **zod**  
  Used for schema validation and type-safe data parsing across both backend and frontend.

- **typescript**  
  Provides static typing and type checking for all shared code.

---

### Backend (`app/back/package.json`)

- **express**  
  Web framework for building the REST API.

- **cors**  
  Middleware to enable Cross-Origin Resource Sharing for the API.

- **dotenv**  
  Loads environment variables from `.env` files for configuration.

- **uuid**  
  Generates unique IDs for resources such as flights and bookings.

- **zod**  
  Used for validating and parsing incoming request data.

- **shared**  
  Imports shared types and schemas from the monorepo.

- **@types/cors**, **@types/express**  
  TypeScript type definitions for Express and CORS.

- **nodemon**  
  Development tool for automatically restarting the server on code changes.

- **prettier**  
  Code formatter to enforce consistent code style.

- **typescript**  
  TypeScript compiler for backend code.

---

### Frontend (`app/front/package.json`)

- **react**, **react-dom**  
  Core libraries for building the user interface.

- **@mui/material**, **@mui/icons-material**, **@emotion/styled**  
  Material UI component library and icons for consistent, accessible UI design.

- **@mui/x-date-pickers**  
  Material UI date picker components for selecting dates in forms.

- **@tanstack/react-query**  
  Data fetching, caching, and synchronization for React.

- **react-hook-form**  
  Form state management and validation.

- **@hookform/resolvers**  
  Integrates Zod (and other schema libraries) with React Hook Form.

- **dayjs**  
  Lightweight date manipulation library for formatting and parsing dates.

- **react-router**  
  Routing and navigation for single-page applications.

- **shared**  
  Imports shared types and schemas from the monorepo.

- **zod**  
  Used for validating and parsing form data.

- **@vitejs/plugin-react**, **vite**  
  Fast development server and build tool for React.

- **eslint**, **@eslint/js**, **eslint-plugin-react-hooks**, **eslint-plugin-react-refresh**  
  Linting tools to enforce code quality and best practices.

- **typescript**, **@types/react**, **@types/react-dom**  
  TypeScript and type definitions for React.

---

### Root (`package.json`)

- **zod**  
  Ensures a consistent version of Zod across all packages.

- **pnpm**  
  Monorepo package manager for efficient dependency management.

---

## Summary

- **UI:** React, Material UI, Dayjs, React Router, React Hook Form
- **API:** Express, CORS, Dotenv, UUID
- **Validation:** Zod (shared everywhere)
- **Dev Tools:** TypeScript, ESLint, Prettier, Nodemon, Vite, pnpm
- **Data Fetching:** React Query

All libraries are chosen for their popularity, reliability, and strong TypeScript support, ensuring maintainable and scalable code across the monorepo.
