import type { HeadTag, PageHead } from "@/lib/seo";

/**
 * Marks every <meta>/<link> this code owns, including the ones written into the HTML at build
 * time (see scripts/prerender.ts). On navigation, owned tags the next page does not use are
 * removed, so a canonical or robots tag from one page can never linger on another.
 */
export const SEO_ATTRIBUTE = "data-seo";

function selectorFor(tag: HeadTag): string {
  return tag.kind === "meta"
    ? `meta[${tag.attr}="${tag.key}"]`
    : `link[rel="${tag.rel}"]`;
}

/** Finds the element for a tag in <head>, or creates it. Updating in place avoids duplicates. */
function upsert(tag: HeadTag): HTMLElement {
  const existing = document.head.querySelector<HTMLElement>(selectorFor(tag));
  if (existing) return existing;
  const created = document.createElement(tag.kind);
  if (tag.kind === "meta") created.setAttribute(tag.attr, tag.key);
  else created.setAttribute("rel", tag.rel);
  document.head.appendChild(created);
  return created;
}

/** Writes a page's title and meta/link tags into <head>. Values go through setAttribute only. */
export function applyPageHead({ title, tags }: PageHead): void {
  document.title = title;

  const used = new Set<HTMLElement>();
  for (const tag of tags) {
    const element = upsert(tag);
    element.setAttribute(SEO_ATTRIBUTE, "");
    if (tag.kind === "meta") element.setAttribute("content", tag.content);
    else element.setAttribute("href", tag.href);
    used.add(element);
  }

  for (const element of document.head.querySelectorAll<HTMLElement>(
    `[${SEO_ATTRIBUTE}]`,
  )) {
    if (!used.has(element)) element.remove();
  }
}
