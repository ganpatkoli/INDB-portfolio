import type { ImgHTMLAttributes } from "react";
import imageVariants from "virtual:image-variants";
import { buildSrcSet } from "@/lib/image-variants";

interface ImgProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "loading" | "fetchPriority"
> {
  /** Required: the real file size, so the browser reserves space and the page does not jump.
   *  Also pass them with `fill`: they set the aspect ratio before the image loads. */
  width?: number;
  height?: number;
  /** Set on the single largest image above the fold (the LCP image). Loads it first. */
  priority?: boolean;
  /** Fills a positioned parent (absolute, full size, via the `.img-fill` class). The parent needs `position: relative`. */
  fill?: boolean;
}

/**
 * Plain `<img>` with the performance defaults the template needs: lazy loading and async
 * decoding for everything except the `priority` image. Always pass a meaningful `alt`
 * (or `alt=""` for decoration). Pass `width` and `height` unless you use `fill`.
 *
 * In a production build, large images under /images also get a `srcset` of lighter WebP
 * copies (see vite-plugins/optimize-images.ts), so each screen downloads a suitable size.
 * Pass `sizes` for images that are narrower than the screen, for example
 * `sizes="(min-width: 992px) 50vw, 100vw"`, so the browser picks the right copy.
 */
export function Img({
  priority = false,
  fill = false,
  className,
  alt,
  src,
  srcSet,
  ...rest
}: ImgProps) {
  return (
    <img
      {...rest}
      src={src}
      srcSet={srcSet ?? (src ? buildSrcSet(src, imageVariants) : undefined)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={fill ? ["img-fill", className].filter(Boolean).join(" ") : className}
    />
  );
}
