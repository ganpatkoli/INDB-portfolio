import "dotenv/config";
import path from "node:path";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is required");
}

export const env = {
  port: Number(process.env.PORT || 3003),
  databaseUrl,
  cookieName: "admin_session",
  cookieSecure: process.env.COOKIE_SECURE === "true",
  sessionMaxAgeMs: 7 * 24 * 60 * 60 * 1000,
  adminEmail: (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || "ChangeMe123!",
  uploadsDir: path.resolve(process.cwd(), "public/uploads"),
  // CVs hold personal data: kept outside public/ so only a signed-in admin can download them.
  cvDir: path.resolve(process.cwd(), "storage/cv"),
};
