import { pool } from "../db/pool.js";

export async function getAllSettings(_req, res) {
  const { rows } = await pool.query("SELECT key, value FROM site_settings");
  res.json(Object.fromEntries(rows.map((row) => [row.key, row.value])));
}

export async function getSettingByKey(req, res) {
  const { rows } = await pool.query(
    "SELECT value, updated_at FROM site_settings WHERE key = $1",
    [req.params.key],
  );
  if (!rows.length) return res.status(404).json({ error: "Setting not found" });
  res.json(rows[0].value);
}

export async function getBookedSlots(req, res) {
  const date = String(req.query.date || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: "Valid date (YYYY-MM-DD) is required" });
  }
  const { rows } = await pool.query(
    `SELECT booking_time FROM bookings
     WHERE booking_date = $1 AND status <> 'cancelled'`,
    [date],
  );
  res.json({ date, bookedTimes: rows.map((row) => row.booking_time) });
}

export async function getCollection(req, res) {
  const { collection } = req.params;
  const parsedLimit = Number(req.query.limit);
  const hasLimit = Number.isInteger(parsedLimit) && parsedLimit > 0;
  const query = hasLimit
    ? `SELECT slug, data, sort_order, updated_at
       FROM content_items
       WHERE collection = $1 AND published = true
       ORDER BY sort_order ASC, created_at ASC
       LIMIT $2`
    : `SELECT slug, data, sort_order, updated_at
       FROM content_items
       WHERE collection = $1 AND published = true
       ORDER BY sort_order ASC, created_at ASC`;
  const params = hasLimit ? [collection, parsedLimit] : [collection];
  const { rows } = await pool.query(query, params);
  res.json(rows.map((row) => ({ slug: row.slug, ...row.data })));
}

export async function getCollectionItem(req, res) {
  const { collection, slug } = req.params;
  const { rows } = await pool.query(
    `SELECT data, updated_at FROM content_items
     WHERE collection = $1 AND slug = $2 AND published = true`,
    [collection, slug],
  );
  if (!rows.length) return res.status(404).json({ error: "Content not found" });
  res.json({ slug, ...rows[0].data });
}
