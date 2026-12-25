import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { env } from "../config/env.js";
import { pool } from "../db/pool.js";
import { zodFieldErrors } from "../validators/forms.js";
import { applicationSchema, requirementSchema } from "../validators/staffing.js";

/** A CV must be a real PDF or Word file: the first bytes are checked, not only the name. */
const CV_TYPES = {
  ".pdf": [0x25, 0x50, 0x44, 0x46],
  ".doc": [0xd0, 0xcf, 0x11, 0xe0],
  ".docx": [0x50, 0x4b, 0x03, 0x04],
};

const invalid = (res, fieldErrors) => res.status(422).json({ ok: false, fieldErrors });
const isSpam = (body) => typeof body?.website === "string" && body.website.trim() !== "";

export async function submitRequirement(req, res) {
  if (isSpam(req.body)) return res.json({ ok: true });
  const parsed = requirementSchema.safeParse(req.body ?? {});
  if (!parsed.success) return invalid(res, zodFieldErrors(parsed.error.issues));
  const d = parsed.data;
  await pool.query(
    `INSERT INTO staffing_requirements (company, name, email, phone, model, roles, headcount, duration, message)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [d.company, d.name, d.email.toLowerCase(), d.phone, d.model, d.roles, d.headcount, d.duration, d.message],
  );
  return res.status(201).json({ ok: true });
}

export async function submitApplication(req, res) {
  if (isSpam(req.body)) return res.json({ ok: true });
  const parsed = applicationSchema.safeParse(req.body ?? {});
  if (!parsed.success) return invalid(res, zodFieldErrors(parsed.error.issues));

  const file = req.file;
  if (!file) return invalid(res, { cv: "Please attach your CV." });
  const ext = path.extname(file.originalname).toLowerCase();
  const magic = CV_TYPES[ext];
  if (!magic || !magic.every((byte, i) => file.buffer[i] === byte)) {
    return invalid(res, { cv: "Upload a PDF, DOC or DOCX file." });
  }

  const stored = `${randomUUID()}${ext}`;
  await fs.mkdir(env.cvDir, { recursive: true });
  await fs.writeFile(path.join(env.cvDir, stored), file.buffer);

  const d = parsed.data;
  await pool.query(
    `INSERT INTO developer_applications (name, email, phone, role, experience, skills, location, portfolio, message, cv_file, cv_name)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [d.name, d.email.toLowerCase(), d.phone, d.role, d.experience, d.skills, d.location, d.portfolio, d.message, stored, file.originalname.slice(0, 200)],
  );
  return res.status(201).json({ ok: true });
}

/** `?inline=1` shows a PDF inside the admin page; otherwise the file is downloaded. */
export async function downloadCv(req, res) {
  const { rows } = await pool.query(
    "SELECT cv_file, cv_name FROM developer_applications WHERE id = $1",
    [req.params.id],
  );
  if (!rows.length || !rows[0].cv_file) return res.status(404).json({ error: "No CV file for this application" });
  const file = path.join(env.cvDir, path.basename(rows[0].cv_file));
  if (req.query.inline === "1" && file.endsWith(".pdf")) {
    // The default policy blocks the browser's PDF viewer; only our own pages may frame it.
    res.set("Content-Security-Policy", `frame-ancestors 'self' ${env.siteOrigins}`);
    res.removeHeader("X-Frame-Options");
    res.set("Content-Disposition", "inline");
    return res.type("application/pdf").sendFile(file);
  }
  return res.download(file, rows[0].cv_name);
}

/** Deleting an application also deletes the CV file. */
export async function deleteApplication(req, res) {
  const { rows } = await pool.query(
    "DELETE FROM developer_applications WHERE id = $1 RETURNING cv_file",
    [req.params.id],
  );
  if (rows[0]?.cv_file) await fs.rm(path.join(env.cvDir, path.basename(rows[0].cv_file)), { force: true });
  return res.json({ ok: true });
}
