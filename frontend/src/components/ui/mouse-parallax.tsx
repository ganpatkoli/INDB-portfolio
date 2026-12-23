import { useEffect, useRef } from "react";

interface MouseParallaxProps {
  /** How far the background moves sideways, in percent, as the pointer crosses the window. */
  x: number;
  /** Same for the vertical direction. */
  y: number;
}

/**
 * Moves the background image of its parent element with the mouse.
 * Place it as the first child of the element that has the background image.
 * It does nothing for touch screens or visitors who prefer reduced motion, and it only
 * runs while it is mounted (the original script ran on every page and threw errors on pages without the images).
 */
export function MouseParallax({ x, y }: MouseParallaxProps) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = marker.current?.parentElement;
    if (!target) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    let frame = 0;
    let latest: MouseEvent | null = null;

    const apply = () => {
      frame = 0;
      if (!latest) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      target.style.backgroundPositionX = `${((latest.clientX - width) / width) * -x}%`;
      target.style.backgroundPositionY = `${((latest.clientY - height) / height) * -y}%`;
    };

    const onMove = (event: MouseEvent) => {
      latest = event;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(frame);
      target.style.backgroundPositionX = "";
      target.style.backgroundPositionY = "";
    };
  }, [x, y]);

  return <span ref={marker} hidden aria-hidden />;
}
