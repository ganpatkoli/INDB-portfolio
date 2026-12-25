/**
 * Where the API lives. Development uses the Vite proxy (same origin, empty base); the production
 * build calls the live API. `VITE_API_URL` overrides both.
 */
const DEFAULT_URL = import.meta.env.PROD ? "https://v1.api.indbtechsolution.com" : "";
const BASE = (import.meta.env.VITE_API_URL ?? DEFAULT_URL).trim().replace(/\/+$/, "");

/** The API's origin for the Content-Security-Policy, or "" when it is the site's own. */
export const API_ORIGIN = BASE ? new URL(BASE).origin : "";

/** Turns "/api/..." or "/uploads/..." into an address on the API; full URLs are left alone. */
export const apiUrl = (path: string): string => (path.startsWith("/") ? BASE + path : path);

/** `fetch` for the API. The admin session cookie goes along even when the API is on a subdomain. */
export const apiFetch = (path: string, init?: RequestInit): Promise<Response> =>
  fetch(apiUrl(path), { credentials: "include", ...init });

/** Uploaded files are stored as "/uploads/name" and served by the API, not by the site. */
export const assetUrl = (value: string): string => (value.startsWith("/uploads/") ? BASE + value : value);
