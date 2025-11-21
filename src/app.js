import express from "express";
import cors from "cors";
import routes from "./routes/index.route.js";

import morgan from "morgan";
import taskRoutes from "./routes/task.route.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFound } from "./middlewares/notfound.middleware.js";

const app = express();

app.use(cors({
  origin: "*",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));


// Root route (optional)
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running!" });
});

// Main API routes (includes health check)
app.use("/api", routes);
// Task routes
app.use("/api/tasks", taskRoutes);

// 404 handlers
app.use(notFound);
app.use(errorMiddleware);

app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});

export default app;
