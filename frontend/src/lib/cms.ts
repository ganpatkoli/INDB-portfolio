import { apiFetch, assetUrl } from "@/lib/api";

/** Reads the reply, pointing uploaded-file paths at the API. */
async function readJson(response: Response): Promise<unknown> {
  return JSON.parse(await response.text(), (_key, value: unknown) => (typeof value === "string" ? assetUrl(value) : value));
}

export async function cmsGet<T>(path: string, fallback: T): Promise<T> {
  if (typeof window === "undefined") return fallback;
  try {
    const response = await apiFetch(`/api/cms/${path}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return fallback;
    return (await readJson(response)) as T;
  } catch {
    return fallback;
  }
}

export async function cmsGetOne<T>(
  path: string,
  fallback: T | undefined,
): Promise<T | undefined> {
  if (typeof window === "undefined") return fallback;
  try {
    const response = await apiFetch(`/api/cms/${path}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return fallback;
    return (await readJson(response)) as T;
  } catch {
    return fallback;
  }
}

export async function cmsGetSetting<T>(key: string, fallback: T): Promise<T> {
  if (typeof window === "undefined") return fallback;
  try {
    const response = await apiFetch(`/api/cms/settings/${key}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return fallback;
    return (await readJson(response)) as T;
  } catch {
    return fallback;
  }
}
