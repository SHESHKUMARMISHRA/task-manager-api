import { Router } from "express";
import { auth } from "../middlewares/auth.middleware.js";
import { generateAccessToken, generateRefreshToken , deleteRefreshToken} from "../utils/jwt.util.js";
import { redisClient } from "../config/redis.config.js";


// index.route.js (add signup)
import { User } from "../models/user.js";
import { v4 as uuidv4 } from "uuid";

const router = Router();

// Health check for /api
router.get("/", (req, res) => {
  res.json({ status: "success", message: "API is running!" });
});


router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "Email already in use" });

    const user = new User({
      uuid: uuidv4(),
      name,
      email,
      password,
      phone,
    });

    await user.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Signup failed" });
  }
});

// Optional: refresh token endpoint
router.post("/token", async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ error: "Refresh token required" });

  try {
    const payload = await verifyRefreshToken(refreshToken); // implement in jwt.util.js
    const accessToken = generateAccessToken({ id: payload.id, email: payload.email });
    res.json({ accessToken });
  } catch (err) {
    res.status(403).json({ error: "Invalid refresh token" });
  }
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
