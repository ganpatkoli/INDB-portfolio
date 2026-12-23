import { pool } from "../db/pool.js";

export async function listCollection(req, res) {
  const { rows } = await pool.query(
    `SELECT id, collection, slug, data, published, sort_order, updated_at
     FROM content_items WHERE collection = $1
     ORDER BY sort_order ASC, updated_at DESC`,
    [req.params.collection],
  );
  res.json(rows);
}

export async function createItem(req, res) {
  const { rows } = await pool.query(
    `INSERT INTO content_items (collection, slug, data, published, sort_order)
     VALUES ($1, $2, $3::jsonb, $4, $5)
     RETURNING *`,
    [
      req.params.collection,
      req.body.slug || null,
      JSON.stringify(req.body.data || {}),
      req.body.published !== false,
      Number(req.body.sort_order || 0),
    ],
  );
  res.status(201).json(rows[0]);
}

export async function updateItem(req, res) {
  const { rows } = await pool.query(
    `UPDATE content_items
     SET slug = $1, data = $2::jsonb, published = $3, sort_order = $4, updated_at = NOW()
     WHERE id = $5 AND collection = $6
     RETURNING *`,
    [
      req.body.slug || null,
      JSON.stringify(req.body.data || {}),
      req.body.published !== false,
      Number(req.body.sort_order || 0),
      req.params.id,
      req.params.collection,
    ],
  );
  if (!rows.length) return res.status(404).json({ error: "Item not found" });
  res.json(rows[0]);
}

export async function deleteItem(req, res) {
  await pool.query("DELETE FROM content_items WHERE id = $1 AND collection = $2", [
    req.params.id,
    req.params.collection,
  ]);
  res.json({ ok: true });
}
