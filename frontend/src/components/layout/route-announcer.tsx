import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

/**
 * A single-page app does not reload, so screen readers would not know the page changed.
 * After each navigation this announces the new page title and moves focus to the main
 * content (without scrolling), like a normal page load. Skipped on the first load.
 */
export function RouteAnnouncer() {
  const { pathname } = useLocation();
  const [message, setMessage] = useState("");
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // Wait a moment so the new page has set its title.
    const timer = window.setTimeout(() => {
      setMessage(document.title);
      document.getElementById("main")?.focus({ preventScroll: true });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}
