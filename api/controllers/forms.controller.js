import { pool } from "../db/pool.js";
import { zonedTimeToUtc } from "../utils/time.js";
import {
  bookingPayloadSchema,
  contactPayloadSchema,
  subscribePayloadSchema,
  zodFieldErrors,
} from "../validators/forms.js";

async function saveEnquiry(payload) {
  const parsed = contactPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      status: 422,
      body: { ok: false, fieldErrors: zodFieldErrors(parsed.error.issues) },
    };
  }
  const data = parsed.data;
  const { rows } = await pool.query(
    `INSERT INTO enquiries (name, email, service, phone, company, budget, subject, message)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [
      data.name,
      data.email.toLowerCase(),
      data.service,
      data.phone || null,
      data.company || null,
      data.budget || null,
      `${data.service} inquiry`,
      data.message,
    ],
  );
  return { status: 201, body: { ok: true, id: rows[0].id } };
}

async function saveBooking(payload) {
  const parsed = bookingPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      status: 422,
      body: { ok: false, fieldErrors: zodFieldErrors(parsed.error.issues) },
    };
  }
  const data = parsed.data;

  const settingsRes = await pool.query(
    "SELECT value FROM site_settings WHERE key = 'booking'",
  );
  const bookingConfig = settingsRes.rows[0]?.value;
  const hostZone = bookingConfig?.timezone || "America/New_York";

  if (
    bookingConfig?.callTypes &&
    !bookingConfig.callTypes.some((c) => c.id === data.callType)
  ) {
    return {
      status: 422,
      body: { ok: false, fieldErrors: { callType: "Please choose a call type." } },
    };
  }

  const existing = await pool.query(
    `SELECT id FROM bookings
     WHERE booking_date = $1 AND booking_time = $2 AND status <> 'cancelled'`,
    [data.date, data.time],
  );
  if (existing.rows.length > 0) {
    return {
      status: 422,
      body: { ok: false, fieldErrors: { time: "That time is no longer available." } },
    };
  }

  const startUtc = zonedTimeToUtc(data.date, data.time, hostZone);
  const { rows } = await pool.query(
    `INSERT INTO bookings (name, email, call_type, booking_date, booking_time, timezone, notes, start_iso)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING id`,
    [
      data.name,
      data.email.toLowerCase(),
      data.callType,
      data.date,
      data.time,
      data.timezone,
      data.notes || "",
      startUtc.toISOString(),
    ],
  );
  return { status: 201, body: { ok: true, id: rows[0].id } };
}

async function saveSubscriber(payload) {
  const parsed = subscribePayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      status: 422,
      body: { ok: false, fieldErrors: zodFieldErrors(parsed.error.issues) },
    };
  }
  const email = parsed.data.email.toLowerCase();
  const { rows } = await pool.query(
    `INSERT INTO subscribers (email)
     VALUES ($1)
     ON CONFLICT (email) DO UPDATE SET status = 'active'
     RETURNING id`,
    [email],
  );
  return { status: 201, body: { ok: true, id: rows[0].id } };
}

const formHandlers = {
  contact: saveEnquiry,
  booking: saveBooking,
  subscribe: saveSubscriber,
};

export async function submitUnifiedForm(req, res) {
  const body = req.body || {};
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return res.json({ ok: true });
  }
  const handler = formHandlers[body.form];
  if (!handler) {
    return res
      .status(400)
      .json({ ok: false, code: "failed", error: "Unknown form type" });
  }
  const out = await handler(body);
  return res.status(out.status).json(out.body);
}

export async function submitEnquiry(req, res) {
  const out = await saveEnquiry({ service: "Other", ...req.body });
  res.status(out.status).json(out.body);
}

export async function submitBooking(req, res) {
  const out = await saveBooking(req.body);
  res.status(out.status).json(out.body);
}

export async function submitSubscriber(req, res) {
  const out = await saveSubscriber(req.body);
  res.status(out.status).json(out.body);
}
