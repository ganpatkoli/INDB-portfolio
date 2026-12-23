import { pool } from "../db/pool.js";

export async function getOverview(_req, res) {
  const [enquiries, bookings, subscribers, media, content, requirements, applications] = await Promise.all([
    pool.query("SELECT COUNT(*)::int AS count FROM enquiries"),
    pool.query("SELECT COUNT(*)::int AS count FROM bookings"),
    pool.query("SELECT COUNT(*)::int AS count FROM subscribers"),
    pool.query("SELECT COUNT(*)::int AS count FROM media"),
    pool.query("SELECT COUNT(*)::int AS count FROM content_items"),
    pool.query("SELECT COUNT(*)::int AS count FROM staffing_requirements"),
    pool.query("SELECT COUNT(*)::int AS count FROM developer_applications"),
  ]);
  res.json({
    enquiries: enquiries.rows[0].count,
    requirements: requirements.rows[0].count,
    applications: applications.rows[0].count,
    bookings: bookings.rows[0].count,
    subscribers: subscribers.rows[0].count,
    media: media.rows[0].count,
    content: content.rows[0].count,
  });
}
