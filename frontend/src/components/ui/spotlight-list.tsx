import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

interface SpotlightListProps {
  className?: string;
  children: ReactNode;
}

/**
 * A list whose items glow where the mouse is. Items opt in with `data-spot`; the pointer
 * position is written to their `--mx` / `--my` CSS variables and the styles do the rest.
 * Touch and pen input are ignored, and nothing runs until the mouse moves.
 */
export function SpotlightList({ className, children }: SpotlightListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const frame = useRef(0);

  useEffect(() => () => window.cancelAnimationFrame(frame.current), []);

  function handlePointerMove(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    window.cancelAnimationFrame(frame.current);
    frame.current = window.requestAnimationFrame(() => {
      listRef.current?.querySelectorAll<HTMLElement>("[data-spot]").forEach((item) => {
        const box = item.getBoundingClientRect();
        item.style.setProperty("--mx", `${clientX - box.left}px`);
        item.style.setProperty("--my", `${clientY - box.top}px`);
      });
    });
  }

  return (
    <ul ref={listRef} role="list" className={className} onPointerMove={handlePointerMove}>
      {children}
    </ul>
  );
}
