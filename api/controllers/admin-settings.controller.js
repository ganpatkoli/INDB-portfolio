import { pool } from "../db/pool.js";

export async function listSettings(_req, res) {
  const { rows } = await pool.query(
    "SELECT key, value FROM site_settings ORDER BY key ASC",
  );
  res.json(Object.fromEntries(rows.map((row) => [row.key, row.value])));
}

export async function upsertSetting(req, res) {
  const { rows } = await pool.query(
    `INSERT INTO site_settings (key, value, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
     RETURNING *`,
    [req.params.key, JSON.stringify(req.body)],
  );
  res.json(rows[0]);
}
