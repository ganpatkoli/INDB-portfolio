import { useEffect } from "react";
import { applyPageHead } from "@/lib/head";
import { buildPageHead, DEFAULT_OG_IMAGE, type PageHeadInput } from "@/lib/seo";

/**
 * Sets the page title, description, canonical URL and social tags. Renders nothing.
 * Put one `<Seo ... />` at the top of every page component.
 */
export function Seo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type,
  absoluteTitle,
  noindex,
  keywords,
}: PageHeadInput) {
  const { url, width, height, alt } = image;

  useEffect(() => {
    applyPageHead(
      buildPageHead({
        title,
        description,
        path,
        image: { url, width, height, alt },
        type,
        absoluteTitle,
        noindex,
        keywords,
      }),
    );
  }, [title, description, path, url, width, height, alt, type, absoluteTitle, noindex, keywords]);

  return null;
}
