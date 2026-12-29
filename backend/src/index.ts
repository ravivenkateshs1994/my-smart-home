import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";
import { config } from "./config.js";
import { apiRouter } from "./routes/api.js";

const app = express();
app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: "same-site" } }));
app.use(express.json({ limit: "32kb" }));
app.get("/", (_req, res) => res.json({ name: "My Smart Home API", status: "running" }));
app.use("/api", apiRouter);
const errors: ErrorRequestHandler = (error, _req, res, _next) => {
  const message = error instanceof Error ? error.message : "Unexpected server error";
  res.status(/not enabled|not configured|Invalid entity/i.test(message) ? 400 : 502).json({ error: message });
};
app.use(errors);
app.listen(config.port, config.host, () => console.log(`API listening on http://${config.host}:${config.port}`));
