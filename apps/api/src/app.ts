import cors from "cors";
import express from "express";
import { errorHandler } from "./errors.js";
import { authRouter } from "./routes/auth.js";
import { bookingsRouter } from "./routes/bookings.js";
import { coursesRouter } from "./routes/courses.js";
import { sessionsRouter } from "./routes/sessions.js";
import { trainersRouter } from "./routes/trainers.js";
import { usersRouter } from "./routes/users.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", authRouter);
  app.use("/api/courses", coursesRouter);
  app.use("/api/trainers", trainersRouter);
  app.use("/api/sessions", sessionsRouter);
  app.use("/api/users", usersRouter);
  app.use("/api/bookings", bookingsRouter);

  app.use(errorHandler);

  return app;
}
