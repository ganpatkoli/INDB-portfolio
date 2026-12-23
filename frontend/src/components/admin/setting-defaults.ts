import { aboutFeature } from "@/data/about";
import { digitalFeature } from "@/data/home-content";
import { mergeDefaults, siteContentDefaults, type SiteContentKey } from "@/lib/site-content";

export function withSettingDefaults(
  key: string,
  value: Record<string, unknown>,
): Record<string, unknown> {
  if (key in siteContentDefaults) {
    return mergeDefaults(
      siteContentDefaults[key as SiteContentKey] as unknown as Record<string, unknown>,
      value,
    );
  }
  if (key === "home") {
    const existing =
      value.digitalFeature && typeof value.digitalFeature === "object"
        ? (value.digitalFeature as Record<string, unknown>)
        : {};
    return {
      ...value,
      digitalFeature: { ...digitalFeature, ...existing },
    };
  }
  if (key === "about") {
    const existing =
      value.feature && typeof value.feature === "object"
        ? (value.feature as Record<string, unknown>)
        : {};
    return {
      ...value,
      feature: { ...aboutFeature, ...existing },
    };
  }
  return value;
}
