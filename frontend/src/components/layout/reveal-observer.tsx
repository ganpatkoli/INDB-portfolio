import { useLocation } from "react-router";
import { useEffect } from "react";

const DEFAULT_OFFSET = 80;

function show(element: Element) {
  element.classList.add("is-revealed");
}

/**
 * Plays the entrance animation of every `[data-reveal]` element once it enters the viewport.
 * One IntersectionObserver per distinct offset; mounted once in the root layout.
 * The `reveal-ready` class that hides elements before they animate is added by the tiny
 * inline script in `index.html`, so there is no flash on first paint.
 */
export function RevealObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!document.documentElement.classList.contains("reveal-ready")) return;
    // Tell the stylesheet that scripts are running, which switches off the 3-second failsafe.
    document.documentElement.classList.add("reveal-active");

    const observers = new Map<number, IntersectionObserver>();
    const targets = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not(.is-revealed)",
    );

    const observerFor = (offset: number) => {
      const existing = observers.get(offset);
      if (existing) return existing;
      const created = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            show(entry.target);
            created.unobserve(entry.target);
          }
        },
        { rootMargin: `0px 0px -${offset}px 0px`, threshold: 0 },
      );
      observers.set(offset, created);
      return created;
    };

    targets.forEach((element) => {
      const offset = Number(element.dataset.revealOffset ?? DEFAULT_OFFSET);
      observerFor(Number.isFinite(offset) ? offset : DEFAULT_OFFSET).observe(element);
    });

    // A keyboard user can tab to a link that has not animated in yet: show it straight away.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const pending = target.closest(
        "[data-reveal]:not(.is-revealed):not([data-reveal-now])",
      );
      if (pending) show(pending);
    };
    document.addEventListener("focusin", onFocusIn);

    return () => {
      document.removeEventListener("focusin", onFocusIn);
      observers.forEach((observer) => observer.disconnect());
    };
  }, [pathname]);

  return null;
}
