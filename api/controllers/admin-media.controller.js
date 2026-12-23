import fs from "node:fs";
import path from "node:path";
import { env } from "../config/env.js";
import { pool } from "../db/pool.js";

export async function listMedia(_req, res) {
  const { rows } = await pool.query("SELECT * FROM media ORDER BY created_at DESC");
  res.json(rows);
}

export async function uploadMedia(req, res) {
  if (!req.file) return res.status(400).json({ error: "A valid image file is required" });
  const url = `/uploads/${req.file.filename}`;
  const { rows } = await pool.query(
    `INSERT INTO media (name, mime_type, url, size_bytes)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [req.file.originalname, req.file.mimetype, url, req.file.size],
  );
  res.status(201).json(rows[0]);
}

export async function deleteMedia(req, res) {
  const { rows } = await pool.query("DELETE FROM media WHERE id = $1 RETURNING url", [
    req.params.id,
  ]);
  const url = rows[0]?.url;
  if (url && url.startsWith("/uploads/")) {
    fs.unlink(path.join(env.uploadsDir, path.basename(url)), () => undefined);
  }
  res.json({ ok: true });
}
