import { createClient } from "redis";
import { env } from "./env.config.js";

export const redisClient = createClient({
  socket: {
    host: env.redisHost,
    port: env.redisPort
  }
});

redisClient.on("connect", () => console.log("🔌 Redis connected"));
redisClient.on("error", (err) => console.error("Redis error:", err.message));

export const connectRedis = async () => {
  await redisClient.connect();
};
