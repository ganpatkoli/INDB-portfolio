import { useEffect, useRef } from "react";

/** Two-layer custom cursor. Only active for fine pointers without reduced-motion. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!enabled || reduce) return;

    const move = (event: MouseEvent) => {
      const transform = `translate3d(calc(${event.clientX}px - 50%), calc(${event.clientY}px - 50%), 0)`;
      for (const el of [dot.current, ring.current]) {
        if (!el) continue;
        el.style.transform = transform;
        el.classList.add("is-visible");
      }
    };

    const setHover = (event: MouseEvent, on: boolean) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a")) {
        document.body.classList.toggle("cursor-hover--a", on);
      }
    };
    const over = (event: MouseEvent) => setHover(event, true);
    const out = (event: MouseEvent) => setHover(event, false);

    document.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.body.classList.remove("cursor-hover--a");
    };
  }, []);

  return (
    <>
      <div ref={dot} data-cursor="0" aria-hidden />
      <div ref={ring} data-cursor="1" aria-hidden />
    </>
  );
}
