import bcrypt from "bcryptjs";
import { env } from "../config/env.js";
import { pool } from "../db/pool.js";
import { generateSessionToken, hashToken } from "../utils/crypto.js";

export async function login(req, res) {
  const email = String(req.body?.email || "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password || "");
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const result = await pool.query(
    "SELECT id, name, email, role, password_hash FROM admin_users WHERE email = $1",
    [email],
  );
  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = generateSessionToken();
  await pool.query(
    `INSERT INTO admin_sessions (token_hash, user_id, expires_at)
     VALUES ($1, $2, NOW() + INTERVAL '7 days')`,
    [hashToken(token), user.id],
  );

  res.cookie(env.cookieName, token, {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: "strict",
    maxAge: env.sessionMaxAgeMs,
  });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
}

export async function logout(req, res) {
  const token = req.cookies[env.cookieName];
  await pool.query("DELETE FROM admin_sessions WHERE token_hash = $1", [
    hashToken(token),
  ]);
  res.clearCookie(env.cookieName);
  res.json({ ok: true });
}

export function getMe(req, res) {
  res.json(req.admin);
}
