import { pool } from "./auth.repo.js";

export async function findByEmail(email) {
  const { rows } = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);
  return rows[0];
}

export async function createUser(username, email, hashPass) {
  const { rows } = await pool.query(
    `INSERT INTO users (username , email, password) VALUES ($1,$2,$3) RETURNING (email, username)`,
    [username, email, hashPass],
  );
  return rows;
}

export async function findById(id) {
  const { rows } = await pool.query(
    ` select id , username, email, role, created_at FROM users where id = $1`,
    [id],
  );
  return rows[0];
}
