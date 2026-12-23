interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders structured data for search engines.
 * The JSON is built from our own typed content, and "<" is escaped so that text
 * containing "</script>" can never close the tag early.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
