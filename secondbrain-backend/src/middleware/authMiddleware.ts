import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UserModel } from "../model/userSchema";
import {
  AuthenticatedRequest,
  JwtPayload,
} from "../types/AuthenticatedRequest"; // 👈 import here

export const authMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    const user = await UserModel.findById(decoded.userId);
    console.log("Decoded user:", decoded);
    console.log("Found user:", user);

if (!user || !user._id) {
  return res.status(401).json({ message: "User not found or removed" });
}

req.user = {
  userId: user._id.toString(), 
  username: user.username,
};

    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
