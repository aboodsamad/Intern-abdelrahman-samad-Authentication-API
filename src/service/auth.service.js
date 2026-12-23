import * as userRepo from "../repo/user.repo.js";
import { AppError } from "../utils/AppError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";
import * as tokenRepo from "../repo/token.repo.js";

export async function createUser(username, email, password) {
  const exist = await userRepo.findByEmail(email);
  console.log(!exist);
  if (exist) throw new AppError(`this email is already exist`, 409);
  const hashPass = await bcrypt.hash(password, 10);
  const new_account = await userRepo.createUser(username, email, hashPass);
  return new_account;
}

export async function logIn(email, password) {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new AppError("Invalid email or password", 401);
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Invalid email or password", 401);

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN, jwtid: randomUUID() },
  );

  const { password: _removed, ...safeUser } = user;
  return { token, user: safeUser };
}

export async function getMe(id) {
  const user = await userRepo.findById(id);
  if (!user) throw new AppError("User Not Found", 404);
  return user;
}

export async function listUsers() {
  const users = await userRepo.listUsers();
  if (users.length == 0) throw new AppError("there is no users ", 400);
  return users;
}

export async function logOut(jti, exp) {
  await tokenRepo.revokeToken(jti, new Date(exp * 1000));
  await tokenRepo.deleteExpired();
}
