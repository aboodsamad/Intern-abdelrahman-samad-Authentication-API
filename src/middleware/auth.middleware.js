import { AppError } from "../utils/AppError.js";
import validator from "validator";

export function checkUsername(req, res, next) {
  const username = req.body.username ?? "";
  if (!username || !username.trim() || !typeof username == "string") {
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

export function checkPassword(req, res, next) {
  const password = req.body.password ?? "" ;
  if (!validator.isStrongPassword(password, { minLength: 8 }))
    throw new AppError("Please Enter a Strong password ");

  next();
}
