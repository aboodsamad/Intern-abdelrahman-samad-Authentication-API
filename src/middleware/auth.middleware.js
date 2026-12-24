import { isRevoked } from "../repo/token.repo.js";
import { AppError } from "../utils/AppError.js";
import jwt from "jsonwebtoken";
import validator from "validator";

export function checkUsername(req, res, next) {
  const username = req.body?.username ?? "";
  if (typeof username !== "string" || !username.trim()) {
    throw new AppError("you should enter a valid username", 400);
  }
  next();
}

export function checkEmail(req, res, next) {
  const email = req.body?.email ?? "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    throw new AppError("Please Enter a valid email", 400);
  next();
}

export function checkPasswordLogIn(req, res, next) {
  const password = req.body?.password ?? "";
  if (typeof password !== "string" || !password.trim())
    throw new AppError("Email or password are Invalid ", 400);

  next();
}

export function checkPasswordSignUp(req, res, next) {
  const password = req.body?.password ?? "";
  if (
    typeof password !== "string" ||
    !password.trim() ||
    !validator.isStrongPassword(password, { minLength: 8 })
  )
    throw new AppError("Please Enter a Strong password ", 400);

  next();
}
export const authenticate = async (req, res, next) => {
  const header = req.headers?.authorization ?? "";
  if (!header || !header.startsWith("Bearer "))
    throw new AppError("No Token Provided", 401);

  const [, token] = header.split(" ");
  let playload;
  try {
    playload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError("Invalid or expired Token", 401);
  }

  const is_revoked = await isRevoked(playload.jti);
  if (is_revoked) throw new AppError("Token has been revoked", 401);
  req.user = playload;
  next();
};

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) throw new AppError("Forbidden", 403);
    next();
  };
}
