import { env } from "../config/env.js";
import { pool } from "../db/pool.js";
import { hashToken } from "../utils/crypto.js";

export async function requireAdmin(req, res, next) {
  const token = req.cookies[env.cookieName];
  if (!token) return res.status(401).json({ error: "Authentication required" });

  const result = await pool.query(
    `SELECT u.id, u.name, u.email, u.role
     FROM admin_sessions s
     JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
    [hashToken(token)],
  );
  if (!result.rows.length) {
    return res.status(401).json({ error: "Session expired" });
  }
  req.admin = result.rows[0];
  next();
}
