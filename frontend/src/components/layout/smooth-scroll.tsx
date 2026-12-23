import { useLocation } from "react-router";
import { useEffect, useRef } from "react";
import { setSmoothScroll } from "@/lib/smooth-scroll";

/**
 * Smooth, inertial mouse-wheel scrolling (Lenis, MIT). Renders nothing.
 *
 * - Scrolling stays native: the page is still scrolled by the browser, so sticky headers,
 *   CSS scroll-driven animations, IntersectionObserver reveals and find-in-page keep working.
 * - Touch screens keep their own momentum scrolling; only the wheel is smoothed.
 * - Visitors who prefer reduced motion get plain scrolling (Lenis honours the setting).
 * - The library loads after the page is interactive, so it never delays first paint.
 * - Tune the feel with `lerp` (lower = more glide) and `wheelMultiplier` below.
 */
export function SmoothScroll() {
  const { pathname } = useLocation();
  const lenisRef = useRef<{
    scrollTo: (y: number, o: { immediate: boolean; force: boolean }) => void;
  } | null>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        wheelMultiplier: 0.95,
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      setSmoothScroll(lenis);
      destroy = () => {
        lenis.destroy();
        lenisRef.current = null;
        setSmoothScroll(null);
      };
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  // A new page starts at the top, without gliding down from the previous page's position.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
