import { siteConfig } from "@/lib/site-config";

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} - ${siteConfig.tagline}`,
};

const MAX_TITLE_LENGTH = 65;
const MAX_DESCRIPTION_LENGTH = 155;

/** Shortens text to fit a search result description, cutting at a word boundary. */
export function truncate(text: string, max = MAX_DESCRIPTION_LENGTH): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:\s]+$/, "")}…`;
}

/** Absolute URL for a path on this site. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export interface PageHeadInput {
  title: string;
  description: string;
  /** Path of the page, for example "/about". Becomes the canonical URL. */
  path: string;
  /** Social sharing image. Defaults to the site-wide image. */
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article";
  /** Use the title exactly as written, without the " | Site name" suffix. */
  absoluteTitle?: boolean;
  /** Keep the page out of search results (404 and error pages). It gets no canonical URL. */
  noindex?: boolean;
  /** Search words for the page, comma separated. */
  keywords?: string;
}

/** One `<meta>` or `<link>` element, identified by `key` so it is updated, never duplicated. */
export type HeadTag =
  | { kind: "meta"; attr: "name" | "property"; key: string; content: string }
  | { kind: "link"; rel: string; href: string };

export interface PageHead {
  title: string;
  tags: HeadTag[];
}

/**
 * One place that builds the title, description, canonical URL, Open Graph and Twitter tags,
 * so every page has the full set and none is forgotten. `components/seo/seo.tsx` applies it.
 */
export function buildPageHead({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  absoluteTitle = false,
  noindex = false,
  keywords,
}: PageHeadInput): PageHead {
  // Long titles skip the " | Site name" suffix so search results do not cut them off.
  const suffixed = `${title} | ${siteConfig.name}`;
  const fullTitle =
    absoluteTitle || suffixed.length > MAX_TITLE_LENGTH ? title : suffixed;
  const shortDescription = truncate(description);
  const imageUrl = absoluteUrl(image.url);
  const url = absoluteUrl(path);

  const tags: HeadTag[] = [
    { kind: "meta", attr: "name", key: "description", content: shortDescription },
    ...(keywords ? [{ kind: "meta", attr: "name", key: "keywords", content: keywords } as const] : []),
    {
      kind: "meta",
      attr: "name",
      key: "robots",
      content: noindex ? "noindex, follow" : "index, follow",
    },
    // A page that is kept out of search results has no canonical URL to point to.
    ...(noindex ? [] : [{ kind: "link", rel: "canonical", href: url } as const]),
    { kind: "meta", attr: "property", key: "og:type", content: type },
    { kind: "meta", attr: "property", key: "og:site_name", content: siteConfig.name },
    { kind: "meta", attr: "property", key: "og:locale", content: siteConfig.locale },
    { kind: "meta", attr: "property", key: "og:title", content: fullTitle },
    { kind: "meta", attr: "property", key: "og:description", content: description },
    ...(noindex
      ? []
      : [{ kind: "meta", attr: "property", key: "og:url", content: url } as const]),
    { kind: "meta", attr: "property", key: "og:image", content: imageUrl },
    { kind: "meta", attr: "name", key: "twitter:card", content: "summary_large_image" },
    { kind: "meta", attr: "name", key: "twitter:title", content: fullTitle },
    { kind: "meta", attr: "name", key: "twitter:description", content: description },
    { kind: "meta", attr: "name", key: "twitter:image", content: imageUrl },
  ];
  if (image.width) {
    tags.push({
      kind: "meta",
      attr: "property",
      key: "og:image:width",
      content: String(image.width),
    });
  }
  if (image.height) {
    tags.push({
      kind: "meta",
      attr: "property",
      key: "og:image:height",
      content: String(image.height),
    });
  }
  if (image.alt) {
    tags.push({
      kind: "meta",
      attr: "property",
      key: "og:image:alt",
      content: image.alt,
    });
  }
  return { title: fullTitle, tags };
}
