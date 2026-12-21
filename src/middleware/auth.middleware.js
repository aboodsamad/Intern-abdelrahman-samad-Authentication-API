import { AppError } from "../utils/AppError.js";
import validator from "validator";
import jwt from "jsonwebtoken";

export function checkUsername(req, res, next) {
  const username = req.body.username ?? "";
  if (typeof username !== "string" || !username.trim()) {
    throw new AppError("you should enter a valid username", 400);
  }
  next();
}

export function checkEmail(req, res, next) {
  const email = req.body.email ?? "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    throw new AppError("Please Enter a valid email", 400);
  next();
}

// !validator.isStrongPassword(password, { minLength: 8 })
export function checkPassword(req, res, next) {
  const password = req.body.password ?? "";
  if (typeof password !== "string")
    throw new AppError("Please Enter a Strong password ", 400);

  next();
}

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer "))
    throw new AppError("No Token Provided", 401);

  const token = header.split(" ");
  try {
    req.user = jwt.verify(token[1], process.env.JWT_SECRET);
  } catch {
    throw new AppError("Invalid or expired Token", 401);
  }
  next();
};

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) throw new AppError("Forbiden", 403);
    next();
  };
}
