import { useEffect, useRef, type ReactNode } from "react";

interface SoonStageProps {
  className?: string;
  children: ReactNode;
}

/**
 * Wrapper that moves the headline spotlight with the mouse. It finds the element marked
 * `data-soon-spot` and writes two CSS variables (--soon-x, --soon-y, in pixels inside that element);
 * the look lives in coming-soon.scss. Touch screens and visitors who prefer reduced motion get a
 * CSS-only drift or a still light instead, so nothing runs here for them.
 */
export function SoonStage({ className, children }: SoonStageProps) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    const spot = el?.querySelector<HTMLElement>("[data-soon-spot]");
    if (!el || !spot) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduce) return;

    const middle = () => {
      const box = spot.getBoundingClientRect();
      return { x: box.width / 2, y: box.height / 2 };
    };

    let frame = 0;
    const current = middle();
    const target = { ...current };

    const paint = () => {
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      el.style.setProperty("--soon-x", `${current.x.toFixed(1)}px`);
      el.style.setProperty("--soon-y", `${current.y.toFixed(1)}px`);
      const settled =
        Math.abs(target.x - current.x) < 0.1 && Math.abs(target.y - current.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(paint);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      const box = spot.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      run();
    };
    const onLeave = () => {
      Object.assign(target, middle());
      run();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stage} className={className}>
      {children}
    </div>
  );
}
