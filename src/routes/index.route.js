import { Router } from "express";
import { auth } from "../middlewares/auth.middleware.js";
import { generateAccessToken, generateRefreshToken , deleteRefreshToken} from "../utils/jwt.util.js";
import { redisClient } from "../config/redis.config.js";

const router = Router();
// Health check for /api
router.get("/", (req, res) => {
  res.json({ status: "success", message: "API is running!" });
});


router.post("/login", async (req, res) => {
  const user = { id: 1, email: "test@example.com" };

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

 // Convert to string explicitly (usually already string, but safe)
  const tokenString = typeof refreshToken === "string" ? refreshToken : JSON.stringify(refreshToken);

  await redisClient.set(`user:${user.id}:refreshToken`, tokenString, {
    EX: 7 * 24 * 60 * 60, // 7 days
  });

  res.json({
    message: "Logged in",
    accessToken,
    refreshToken, // now a proper string
  });
});

// Logout route
router.post("/logout", auth, async (req, res) => {
  try {
    await deleteRefreshToken(req.user.id);
    res.json({ success: true, message: "Logged out successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Logout failed" });
  }
});


export default router;
