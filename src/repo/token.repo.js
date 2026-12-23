import { pool } from "./auth.repo.js";

export async function revokeToken(jti, expireAt) {
  await pool.query(
    `INSERT INTO revoked_token (jti, expire_at) VALUES ($1,$2)`,
    [jti, expireAt],
  );
}

export async function isRevoked(jti) {
  const { rowCount } = await pool.query(
    `SELECT 1 FROM revoked_token WHERE jti = $1`,
    [jti],
  );
  return rowCount > 0;
}

export async function deleteExpired() {
  await pool.query(`DELETE FROM revoked_token WHERE expire_at < now()`);
}
