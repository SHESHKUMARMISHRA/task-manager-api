import jwt from "jsonwebtoken";
import { env } from "../config/env.config.js";

export const auth = (req, res, next) => {
  //console.log("Auth middleware triggered"); // <-- test
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, env.accessTokenSecret);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
