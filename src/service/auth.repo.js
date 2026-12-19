import * as repo from "../repo/user.repo.js";
import { AppError } from "../utils/AppError.js";
import bcrypt from "bcrypt";

export async function createUser(username, email, password) {
  const exist = await repo.findByEmail(email);
  console.log(!exist);
  if (exist) throw new AppError(`this email is already exist`, 400);
  const hashPass = await bcrypt.hash(password,10);
  const new_account = await repo.createUser(username, email, hashPass);
  return new_account;
}
