import * as service from "../service/auth.repo.js";

export async function createUser(req, res) {
  const { username, email, password } = req.body;
  const new_user = await service.createUser(username, email, password);
  return res.status(201).json(new_user);
}
