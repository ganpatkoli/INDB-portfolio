import { pool } from "../db/pool.js";

const TABLES = {
  enquiries: {
    table: "enquiries",
    statuses: ["new", "read", "closed"],
    defaultStatus: "new",
  },
  bookings: {
    table: "bookings",
    statuses: ["confirmed", "completed", "cancelled"],
    defaultStatus: "confirmed",
  },
  subscribers: { table: "subscribers", statuses: ["active"], defaultStatus: "active" },
  requirements: {
    table: "staffing_requirements",
    statuses: ["new", "read", "closed"],
    defaultStatus: "new",
  },
  applications: {
    table: "developer_applications",
    statuses: ["new", "read", "closed"],
    defaultStatus: "new",
  },
};

export function createSubmissionHandlers(kind) {
  const config = TABLES[kind];

  return {
    async list(_req, res) {
      const { rows } = await pool.query(
        `SELECT * FROM ${config.table} ORDER BY created_at DESC`,
      );
      res.json(rows);
    },

    async updateStatus(req, res) {
      const nextStatus = config.statuses.includes(req.body?.status)
        ? req.body.status
        : config.defaultStatus;
      await pool.query(`UPDATE ${config.table} SET status = $1 WHERE id = $2`, [
        nextStatus,
        req.params.id,
      ]);
      res.json({ ok: true });
    },

    async remove(req, res) {
      await pool.query(`DELETE FROM ${config.table} WHERE id = $1`, [req.params.id]);
      res.json({ ok: true });
    },
  };
}
