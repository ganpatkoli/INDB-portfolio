import { useLocation } from "react-router";
import type { ReactNode } from "react";

/** Routes that draw their own full-screen layout, without the site header, footer and scroll button. */
const BARE_PATHS = new Set(["/coming-soon"]);

interface ChromeGateProps {
  children: ReactNode;
}

/** Hides the shared site chrome on bare routes. */
export function ChromeGate({ children }: ChromeGateProps) {
  const { pathname } = useLocation();
  return BARE_PATHS.has(pathname) ? null : <>{children}</>;
}
