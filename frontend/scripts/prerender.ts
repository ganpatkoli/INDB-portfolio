/**
 * Runs after `vite build` (see the "prerender" script in package.json).
 *
 * The built site is a single-page app: every address would normally serve the same index.html,
 * so search engines and link previews (Facebook, Slack, WhatsApp, LinkedIn) would all see the
 * home page's title and description. This script fixes that without a server:
 *
 *   - writes one HTML file per page (dist/about/index.html, dist/blog/<slug>/index.html, ...)
 *     with that page's own <title>, description, canonical URL, Open Graph / Twitter tags
 *     and structured data already in <head>
 *   - writes dist/404.html, so unknown addresses get a real "404 Not Found" status
 *   - writes dist/sitemap.xml and dist/robots.txt
 *   - adds a Content-Security-Policy meta tag that works on any host
 *
 * It does not render the page body: that is still drawn by React in the browser, which Google
 * and Bing run. The titles, descriptions and previews come from `src/lib/page-seo.ts`, the
 * same file the pages use, so the two never disagree.
 */
import { API_ORIGIN } from "../src/lib/api";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getSiteRoutes, organizationLd, seo, type JsonLdData } from "@/lib/page-seo";
import { absoluteUrl, buildPageHead, type HeadTag, type PageHeadInput } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const DIST = path.resolve(process.env.PRERENDER_DIST ?? "dist");

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeText(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeXml(value: string): string {
  return escapeText(value).replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function tagHtml(tag: HeadTag): string {
  // data-seo lets the app update or remove these tags later (see src/lib/head.ts).
  return tag.kind === "meta"
    ? `<meta ${tag.attr}="${escapeAttribute(tag.key)}" content="${escapeAttribute(tag.content)}" data-seo>`
    : `<link rel="${escapeAttribute(tag.rel)}" href="${escapeAttribute(tag.href)}" data-seo>`;
}

function jsonLdHtml(data: JsonLdData): string {
  // "<" is escaped so text containing "</script>" can never end the tag early.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json" data-prerendered>${json}</script>`;
}

/**
 * Content-Security-Policy as a <meta> tag, so it works on every host with no server setup.
 * `frame-ancestors` cannot be set this way; the host headers in public/_headers,
 * vercel.json, .htaccess and docs/nginx.conf.example cover it with X-Frame-Options.
 */
function contentSecurityPolicy(): string {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim() ?? "";
  // A relative endpoint such as /api/forms is already covered by 'self'.
  const formOrigin = /^https?:\/\//.test(endpoint) ? new URL(endpoint).origin : "";
  const api = API_ORIGIN ? ` ${API_ORIGIN}` : "";
  return [
    "default-src 'self'",
    "script-src 'self'",
    // React and Swiper set inline style attributes, so styles need 'unsafe-inline'.
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob:${api}`,
    "font-src 'self'",
    `connect-src 'self'${api}${formOrigin ? ` ${formOrigin}` : ""}`,
    // The admin panel shows uploaded CVs from the API in a frame.
    `frame-src ${API_ORIGIN || "'none'"}`,
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");
}

/** Removes the placeholder title and description of the template, then adds this page's head. */
function renderPage(template: string, head: PageHeadInput, jsonLd: JsonLdData[]): string {
  const { title, tags } = buildPageHead(head);
  const csp = `<meta http-equiv="Content-Security-Policy" content="${escapeAttribute(contentSecurityPolicy())}">`;

  // Also removes anything a previous run wrote, so running the script twice is safe.
  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="description"[\s\S]*?>\s*/i, "")
    .replace(/\s*<(?:meta|link)\b[^>]*\bdata-seo\b[^>]*>/gi, "")
    .replace(
      /\s*<script type="application\/ld\+json" data-prerendered>[\s\S]*?<\/script>/gi,
      "",
    )
    .replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/gi, "");

  // The policy must come before any script or stylesheet, so it goes right after the charset.
  html = /<meta\s+charset[^>]*>/i.test(html)
    ? html.replace(/(<meta\s+charset[^>]*>)/i, `$1\n    ${csp}`)
    : html.replace(/<head>/i, `<head>\n    ${csp}`);

  const block = [
    `<title>${escapeText(title)}</title>`,
    ...tags.map(tagHtml),
    // Site-wide Organization / WebSite data plus anything specific to the page.
    ...jsonLd.map(jsonLdHtml),
  ]
    .map((line) => `    ${line}`)
    .join("\n");

  return html.replace(/<\/head>/i, `${block}\n  </head>`);
}

async function writeHtml(urlPath: string, html: string): Promise<void> {
  const file =
    urlPath === "/"
      ? path.join(DIST, "index.html")
      : path.join(DIST, urlPath, "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, "utf8");
}

function priorityOf(urlPath: string): number {
  if (urlPath === "/") return 1;
  return urlPath.split("/").length > 2 ? 0.5 : 0.8;
}

async function main(): Promise<void> {
  let template: string;
  try {
    template = await readFile(path.join(DIST, "index.html"), "utf8");
  } catch {
    throw new Error(
      `Cannot find ${path.join(DIST, "index.html")}. Run "vite build" first.`,
    );
  }

  const routes = await getSiteRoutes();
  const siteWide = [organizationLd()];

  for (const route of routes) {
    await writeHtml(
      route.head.path,
      renderPage(template, route.head, [...siteWide, ...route.jsonLd]),
    );
  }

  // Unknown addresses: hosts such as Netlify, Vercel, GitHub Pages and Cloudflare Pages serve
  // this file with a real 404 status. The app then shows its own "Page not found" screen.
  await writeFile(
    path.join(DIST, "404.html"),
    renderPage(template, seo.notFound, []),
    "utf8",
  );

  const sitemap = routes
    .filter((route) => route.inSitemap)
    .map((route) => {
      const frequency =
        route.head.path === "/" || route.head.path === "/blog" ? "weekly" : "monthly";
      return [
        "  <url>",
        `    <loc>${escapeXml(absoluteUrl(route.head.path))}</loc>`,
        `    <changefreq>${frequency}</changefreq>`,
        `    <priority>${priorityOf(route.head.path).toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");
  await writeFile(
    path.join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`,
    "utf8",
  );
  await writeFile(
    path.join(DIST, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`,
    "utf8",
  );

  console.log(
    `prerender: wrote ${routes.length} pages, 404.html, sitemap.xml and robots.txt`,
  );
  if (!import.meta.env.VITE_SITE_URL) {
    console.warn(
      `prerender: VITE_SITE_URL is not set, so canonical links and the sitemap use ${siteConfig.url}.\n` +
        "           Set it in .env (see .env.example) before you build for production.",
    );
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
