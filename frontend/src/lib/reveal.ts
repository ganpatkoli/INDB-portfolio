import type { CSSProperties } from "react";

/**
 * Entrance animations that replace AOS and WOW/animate.css.
 * Add the returned props to any element: `<h2 {...reveal("fade-up")}>`.
 * The animation runs once, when the element scrolls into view. Nothing is hidden
 * without JavaScript or when the visitor prefers reduced motion.
 */
export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom-in"
  | "zoom-in-right"
  | "slide-in-left"
  | "bounce-in-left"
  | "bounce-in-right";

export interface RevealOptions {
  /** Animation length in milliseconds. Default 700. */
  duration?: number;
  /** Wait before starting, in milliseconds. */
  delay?: number;
  /** Pixels the element must be inside the viewport before it animates. Default 80. */
  offset?: number;
  /**
   * Play the effect as soon as the page paints, with CSS only (no JavaScript needed).
   * Use it for content that is always above the fold, such as hero titles, so it never waits for hydration.
   */
  immediate?: boolean;
}

export interface RevealProps {
  "data-reveal": RevealVariant;
  "data-reveal-offset"?: number;
  "data-reveal-now"?: "";
  style?: CSSProperties;
}

export function reveal(variant: RevealVariant, options: RevealOptions = {}): RevealProps {
  const { duration, delay, offset, immediate } = options;
  const style: Record<string, string> = {};
  if (duration !== undefined) style["--reveal-duration"] = `${duration}ms`;
  if (delay !== undefined) style["--reveal-delay"] = `${delay}ms`;

  return {
    "data-reveal": variant,
    ...(offset !== undefined ? { "data-reveal-offset": offset } : {}),
    ...(immediate ? { "data-reveal-now": "" as const } : {}),
    ...(Object.keys(style).length > 0 ? { style: style as CSSProperties } : {}),
  };
}
