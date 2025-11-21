import app from "./src/app.js";
import { env } from "./src/config/env.config.js";
import { connectDB } from "./src/config/db.config.js";
import { connectRedis, redisClient } from "./src/config/redis.config.js";

let server;

const startServer = async () => {
  try {
    await connectDB();
    await connectRedis();

    server = app.listen(env.port, () =>
      console.log(`🚀 Server running on http://localhost:${env.port}`)
    );

  } catch (err) {
    console.error("❌ Server startup error:", err.message);
    process.exit(1);
  }
};

startServer();

const gracefulShutdown = async () => {
  console.log("\n⏳ Shutting down gracefully...");

  if (server) {
    server.close(() => console.log("🛑 HTTP server closed"));
  }

  try {
    await redisClient.quit();
    console.log("🔌 Redis disconnected");
  } catch {}

  process.exit(0);
};

process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);
