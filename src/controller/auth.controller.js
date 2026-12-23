import * as service from "../service/auth.service.js";

export async function createUser(req, res) {
  const { username, email, password } = req.body;
  const new_user = await service.createUser(username, email, password);
  return res.status(201).json(new_user);
}

export async function getMe(req, res) {
  const id = req.user.id;
  const user = await service.getMe(id);
  return res.status(200).json(user);
}

export async function logIn(req, res) {
  const { email, password } = req.body;
  const user = await service.logIn(email, password);
  return res.status(200).json(user);
}

export async function listUsers(req, res) {
  const users = await service.listUsers();
  return res.status(200).json(users);
}

export async function logOut(req, res) {
  const { jti, exp } = req.user;
  console.log(jti, exp);
  await service.logOut(jti, exp);
  return res
    .status(200)
    .json({ message: "you have been logged out succefully" });
}
