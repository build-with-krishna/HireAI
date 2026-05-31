import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

import http from "http";

import { Server } from "socket.io";

import socketServer from "./socket/socketServer.js";

import path from "path";

import notificationRoutes from "./routes/notificationRoutes.js";

import adminRoutes from "./routes/adminRoutes.js";


dotenv.config();

connectDB();

const app = express();
app.use(
  "/api/notifications",
  notificationRoutes
);

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("HireAI API Running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);

const __dirname = path.resolve();

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "/uploads")
  )
);

const PORT = process.env.PORT || 5000;

const server =
  http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true
  }
});

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});

socketServer(io);