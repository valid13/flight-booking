// import express from "express";
import dotenv from "dotenv";
import app from "./app.js";

// configures dotenv to work in your application
dotenv.config();

const PORT = Number(process.env.PORT || 3001);
const HOST = process.env.API_HOST || "localhost";

console.log(`Starting server on ${HOST}:${PORT}`);
const server = app.listen(PORT, HOST, () => {
  /* eslint-disable no-console */
  console.log(`Listening: ${process.env.API_HOST}:${process.env.PORT}`);
  /* eslint-enable no-console */
});

server.on("error", (err) => {
  if ("code" in err && err.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Please choose another port or stop the process using it.`
    );
  } else {
    console.error("Failed to start server:", err);
  }
  process.exit(1);
});
