import type Lenis from "lenis";

/**
 * Shared handle to the smooth-scroll engine (see components/layout/smooth-scroll.tsx).
 * Components use these helpers instead of touching Lenis directly. When the engine is not
 * running (reduced motion, before it has loaded) they fall back to the browser's own scrolling.
 */
let instance: Lenis | null = null;

export function setSmoothScroll(next: Lenis | null): void {
  instance = next;
}

/** Scrolls to the top with the same easing as wheel scrolling. */
export function scrollToTop(): void {
  if (instance) {
    instance.scrollTo(0, { duration: 1.4 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

/** Freezes page scrolling while a dialog is open, and releases it afterwards. */
export function lockScroll(locked: boolean): void {
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}
