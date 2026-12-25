import { apiFetch } from "@/lib/api";
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface OverviewStats {
  enquiries: number;
  requirements: number;
  applications: number;
  bookings: number;
  subscribers: number;
  media: number;
  content: number;
}

export interface ContentRow {
  id: string;
  slug: string | null;
  data: Record<string, unknown>;
  published: boolean;
  sort_order: number;
}

export interface MediaRow {
  id: string;
  name: string;
  mime_type: string;
  url: string;
  size_bytes: number;
  created_at: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  service: string | null;
  phone: string | null;
  company: string | null;
  budget: string | null;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  call_type: string;
  booking_date: string;
  booking_time: string;
  timezone: string;
  notes: string;
  status: string;
  created_at: string;
}

export interface Subscriber {
  id: string;
  email: string;
  status: string;
  created_at: string;
}

export type AdminTabId =
  | "dashboard"
  | "pages"
  | "content"
  | "settings"
  | "media"
  | "enquiries"
  | "requirements"
  | "applications"
  | "bookings"
  | "subscribers";

export const ADMIN_NAV: ReadonlyArray<{ id: AdminTabId; label: string }> = [
  { id: "dashboard", label: "Dashboard" },
  { id: "pages", label: "Pages" },
  { id: "content", label: "Website content" },
  { id: "settings", label: "SEO & settings" },
  { id: "media", label: "Media library" },
  { id: "enquiries", label: "Enquiries" },
  { id: "requirements", label: "Staffing requirements" },
  { id: "applications", label: "Job applications" },
  { id: "bookings", label: "Call bookings" },
  { id: "subscribers", label: "Subscribers" },
];

export const ADMIN_COLLECTIONS = [
  "services",
  "service_details",
  "projects",
  "project_details",
  "team",
  "team_profiles",
  "posts",
  "article_details",
  "awards",
  "fun_facts",
  "faqs",
  "faq_groups",
  "testimonials",
  "process_steps",
  "clients",
  "digital_clients",
  "digital_services",
  "about_skills",
  "about_values",
] as const;

export const ADMIN_SETTING_KEYS = [
  "general",
  "seo",
  "home",
  "about",
  "landing",
  "about_page",
  "popup",
  "staffing",
  "labels",
  "images",
  "booking",
  "contact",
  "cta",
  "coming_soon",
] as const;

export async function adminApi<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await apiFetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || "Request failed");
  }
  return response.json() as Promise<T>;
}

export async function adminUpload(file: File): Promise<MediaRow> {
  const form = new FormData();
  form.append("file", file);
  const response = await apiFetch("/api/admin/media", { method: "POST", body: form });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error || "Upload failed");
  }
  return response.json() as Promise<MediaRow>;
}
