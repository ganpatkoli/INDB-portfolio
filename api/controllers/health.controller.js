import { pool } from "../db/pool.js";

export async function getHealth(_req, res) {
  await pool.query("SELECT 1");
  res.json({ ok: true, database: "postgresql" });
}
