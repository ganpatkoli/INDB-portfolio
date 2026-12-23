import { useEffect, useRef } from "react";

interface CounterProps {
  target: number;
  durationMs?: number;
}

/**
 * Counts from 0 to `target` the first time it scrolls into view.
 * The final number is rendered on the server, so it is correct without JavaScript
 * and for users who prefer reduced motion.
 */
export function Counter({ target, durationMs = 1800 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    el.textContent = "0";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          // Ease-out: fast start, gentle landing on the final number.
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(target * eased));
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      el.textContent = String(target);
    };
  }, [target, durationMs]);

  return (
    <span ref={ref} className="count">
      {target}
    </span>
  );
}
