import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import routes from "./routes";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler";
import { generalLimiter } from "./middlewares/rateLimit";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan(env.nodeEnv === "development" ? "dev" : "combined"));
app.use(generalLimiter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "fitmeal-api", env: env.nodeEnv });
});

app.use("/api", routes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`🚀 FitMeal API démarrée sur http://localhost:${env.port}`);
  console.log(`   Environnement: ${env.nodeEnv}`);
});
