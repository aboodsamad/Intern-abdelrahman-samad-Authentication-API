import { application } from "express";
import * as repo from "../repo/user.repo.js";
import { AppError } from "../utils/AppError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function createUser(username, email, password,role) {
  const exist = await repo.findByEmail(email);
  console.log(!exist);
  if (exist) throw new AppError(`this email is already exist`, 400);
  const hashPass = await bcrypt.hash(password, 10);
  const new_account = await repo.createUser(username, email, hashPass,role);
  return new_account;
}

export async function logIn(email, password) {
  const user = await repo.findByEmail(email);
  if (!user) throw new AppError("Invalid email or password", 401);
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Invalid email or password", 401);

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN },
  );

  const { password: _removed, ...safeUser } = user;
  return { token, user: safeUser };
}

export async function getMe(id){
  const user = await repo.findById(id);
  if(!user) throw new AppError("User Not Found", 404);
  return user;
}

export async function listUsers(){
  const users = await repo.listUsers();
  if(users.length == 0 ) throw new AppError("there is no users ", 400);
  return users;
}