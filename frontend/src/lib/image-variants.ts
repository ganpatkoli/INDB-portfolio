/**
 * Shared by the build step (`vite-plugins/optimize-images.ts`) and the `Img` component, so the
 * files the build writes and the addresses the page asks for can never disagree.
 */

/**
 * For each image path (such as "/images/blog-1.jpg"): the widths of its WebP copies, and, when
 * the full-size WebP would not be lighter than the original file, the original's own width,
 * so the original is offered as the largest choice.
 */
export type ImageVariantMap = Record<
  string,
  { widths: readonly number[]; original?: number }
>;

/** Widths, in pixels, of the smaller copies the build makes of a large image. */
export const VARIANT_LADDER: readonly number[] = [480, 768, 1080, 1440, 1920];

/** Images this wide or narrower get no extra copies: there is nothing smaller to offer. */
export const MIN_VARIANT_SOURCE_WIDTH = 480;

/**
 * The widths to make for an image `width` pixels wide: every step of the ladder that is clearly
 * smaller than the image (at least 15% smaller, otherwise it adds a file and saves nothing),
 * plus the full width itself, which is the same picture in the lighter WebP format.
 */
export function variantWidths(width: number): number[] {
  if (width <= MIN_VARIANT_SOURCE_WIDTH) return [];
  return [...VARIANT_LADDER.filter((step) => step <= width * 0.85), width];
}

/** "/images/blog/post.jpg" at 768 pixels becomes "/images/_opt/blog/post-768.webp". */
export function variantUrl(src: string, width: number): string {
  const withoutExtension = src.slice(0, src.lastIndexOf("."));
  return `${withoutExtension.replace(/^\/images\//, "/images/_opt/")}-${width}.webp`;
}

/** The `srcset` value for an image, or undefined when the build made no copies of it. */
export function buildSrcSet(src: string, variants: ImageVariantMap): string | undefined {
  const entry = variants[src];
  if (!entry || entry.widths.length === 0) return undefined;
  const choices = entry.widths.map((width) => `${variantUrl(src, width)} ${width}w`);
  if (entry.original) choices.push(`${src} ${entry.original}w`);
  return choices.join(", ");
}
