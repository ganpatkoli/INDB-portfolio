import { useEffect, useRef, useState, type ReactNode } from "react";

interface StickyHeaderProps {
  children: ReactNode;
}

/**
 * Hides the header while scrolling down and reveals it again when scrolling up,
 * once the page has moved past the header height.
 */
export function StickyHeader({ children }: StickyHeaderProps) {
  const ref = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let lastTop = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const top = window.scrollY;
      const threshold = (ref.current?.offsetHeight ?? 80) + 30;
      const isSticky = top >= threshold;
      setSticky(isSticky);
      setShow(isSticky && top < lastTop);
      lastTop = top;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const className = [
    "cs-site-navbar",
    "cs-navbar-style",
    "cs_sticky_header",
    sticky ? "cs_gescout_sticky" : "",
    show ? "cs_gescout_show" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header ref={ref} className={className}>
      {children}
    </header>
  );
}
