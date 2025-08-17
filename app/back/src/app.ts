import cors from "cors";
// import helmet from "helmet";
// import morgan from "morgan";
import express from "express";

import api from "./api/index.js";
import apiErrorMiddleware from "./middlewares/apiErrorMiddleware.js";

const app = express();

app.use(express.json());
// app.use(morgan("dev"));
// app.use(helmet());
app.use(cors());
// app.use(express.json());

app.use("/api/v1", api);
app.use(apiErrorMiddleware);

// app.use(middlewares.notFound);
// app.use(middlewares.errorHandler);

export default app;
