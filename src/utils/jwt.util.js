import jwt from "jsonwebtoken";
import { env } from "../config/env.config.js";
import { redisClient } from "../config/redis.config.js";

export const generateAccessToken = (payload) => {
  return jwt.sign(payload, env.accessTokenSecret, {
    expiresIn: env.accessTokenExpiry
  });
};

export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, env.refreshTokenSecret, {
    expiresIn: env.refreshTokenExpiry
  });
};



export const deleteRefreshToken = async (userId) => {
  try {
    const result = await redisClient.del(`user:${userId}:refreshToken`);
    if (result === 0) {
      console.warn(`No refresh token found for user ${userId}`);
    } else {
      console.log(`Refresh token deleted for user ${userId}`);
    }
    return result;
  } catch (err) {
    console.error("Failed to delete refresh token:", err.message);
    throw err;
  }
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.accessTokenSecret);
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, env.refreshTokenSecret);
};
