import type { CSSProperties } from "react";

/**
 * Background images for sections, set from the markup instead of from the stylesheet.
 *
 * Put the spread on the element whose background you want to change:
 *
 *   <footer className="cs-footer-container" {...bgAttrs("/images/footer-bg.webp")}>
 *
 * It renders `data-bg-url="/images/footer-bg.webp"` (so the value is easy to find in the
 * page source) and passes the image to the stylesheet through the `--bg-url` custom
 * property. The stylesheet keeps the original image as a fallback, so an element without
 * the spread, or with an invalid path, looks exactly as before.
 *
 * Accepted values: a path inside `public/` such as `/images/hero.webp`, or an https URL.
 * Other values (protocol-relative `//host`, `javascript:`, `data:`, quotes, brackets) are
 * ignored. External https images also need their host added to `img-src` in the
 * Content-Security-Policy written by `scripts/prerender.ts`.
 */
const SAFE_URL = /^(?:\/(?!\/)[\w\-./%@]+|https:\/\/[^\s"'()\\<>]+)$/;

export interface BgAttrs {
  "data-bg-url"?: string;
  style?: CSSProperties;
}

export function bgAttrs(url: string): BgAttrs {
  if (!SAFE_URL.test(url)) return {};
  return {
    "data-bg-url": url,
    style: { "--bg-url": `url("${url}")` } as CSSProperties,
  };
}
