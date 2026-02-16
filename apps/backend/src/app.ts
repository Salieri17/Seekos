import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { authRouter } from "./routes/auth";
import { calendarRouter } from "./routes/calendar";
import { newsRouter } from "./routes/news";
import { communityRouter } from "./routes/community";
import { weatherRouter } from "./routes/weather";
import { journalRouter } from "./routes/journal";
import { attachAuthContext } from "./middleware/auth";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use(attachAuthContext);
app.use("/api/auth", authRouter);
app.use("/api/calendar", calendarRouter);
app.use("/api/news", newsRouter);
app.use("/api/community", communityRouter);
app.use("/api/weather", weatherRouter);
app.use("/api/journal", journalRouter);
