import cors from "cors";
import express from "express";

import api from "./api/index.js";
import apiErrorMiddleware from "./middlewares/apiErrorMiddleware.js";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1", api);
app.use(apiErrorMiddleware);

export default app;
