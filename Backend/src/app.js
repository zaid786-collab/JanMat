import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import constituencyRoutes from "./routes/constituencyRoutes.js";

import electionRoutes from "./routes/electionRoutes.js";

import candidateRoutes from "./routes/candidateRoute.js";

import votingRoutes from "./routes/votingRoutes.js";

import resultRoutes from "./routes/resultRoutes.js";

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.use("/api/constituencies", constituencyRoutes);

app.use("/api/elections", electionRoutes);

app.use("/api/candidates",candidateRoutes);

app.use("/api/voting",votingRoutes);

app.use("/api/results", resultRoutes);

app.get("/health", (req,res) => {
    res.status(200).json({
        success: true,
        message: "JanMat API is running",
        environment: process.env.NODE_ENV
    });
});

export default app;