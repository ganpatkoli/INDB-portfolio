import { Fragment, type ReactNode } from "react";
import { useRouteLoaderData } from "react-router";
import { ctaContent } from "@/data/cta";
import { aboutPageDefaults, imageDefaults, landingDefaults, offshoreDefaults, popupDefaults, sectionLabelDefaults, staffingDefaults } from "@/data/landing";
import { cmsGet } from "@/lib/cms";
import { siteConfig } from "@/lib/site-config";

/** Everything the admin panel can change on the public site, with the built-in text as the fallback. */
export const siteContentDefaults = {
  general: siteConfig,
  landing: landingDefaults,
  about_page: aboutPageDefaults,
  popup: popupDefaults,
  offshore: offshoreDefaults,
  staffing: staffingDefaults,
  labels: sectionLabelDefaults,
  images: imageDefaults,
  cta: ctaContent,
};

export type SiteContent = typeof siteContentDefaults;
export type SiteContentKey = keyof SiteContent;

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Objects are merged field by field; lists and text from the admin replace the defaults. */
export function mergeDefaults<T>(base: T, override: unknown): T {
  if (!isObject(base) || !isObject(override)) {
    // Empty text in the admin means "not set", so the built-in text stays.
    return (override === undefined || override === null || override === "" ? base : override) as T;
  }
  const out: Json = { ...base };
  for (const key of Object.keys(override)) {
    out[key] = mergeDefaults((base as Json)[key], override[key]);
  }
  return out as T;
}

/** Route loader of the site shell: one request for every setting. Falls back to the defaults. */
export async function loadSiteContent(): Promise<SiteContent> {
  const stored = await cmsGet<Record<string, unknown>>("settings", {});
  const out = { ...siteContentDefaults } as SiteContent;
  (Object.keys(siteContentDefaults) as SiteContentKey[]).forEach((key) => {
    (out as Record<string, unknown>)[key] = mergeDefaults(siteContentDefaults[key], stored[key]);
  });
  return out;
}

export function useSiteContent(): SiteContent {
  return useRouteLoaderData("root") ?? siteContentDefaults;
}

/** Turns "Pick the model that *fits* you." into text with the starred word emphasised. */
export function rich(text: string): ReactNode {
  return text.split(/\*([^*]+)\*/g).map((part, i) =>
    i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>,
  );
}
