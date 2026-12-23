import { useEffect, useState } from "react";
import { scrollToTop } from "@/lib/smooth-scroll";

export function ScrollToTop() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onScroll = () => setActive(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) window.scrollTo({ top: 0, behavior: "auto" });
    else scrollToTop();
  };

  return (
    <button
      type="button"
      className={`to-top svg-btn${active ? " active" : ""}`}
      aria-label="Scroll to top"
      tabIndex={active ? 0 : -1}
      onClick={scrollTop}
    >
      <svg
        width="50"
        height="50"
        viewBox="0 0 98 98"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <circle cx="49.0645" cy="49.1549" r="47.8649" stroke="#E8602E" />
        <path d="M64.1471 57.8606L49.4516 40.4492L33.9823 57.8606" stroke="#E8602E" />
      </svg>
    </button>
  );
}
