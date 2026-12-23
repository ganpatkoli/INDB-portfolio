import { Link } from "react-router";
import type { ReactNode } from "react";

interface RoundButtonProps {
  href: string;
  children: ReactNode;
  /** "default" is the hero/about button, "alt" the filled variant (CTA), "hero2" the creative-agency hero button. */
  variant?: "default" | "alt" | "hero2";
  className?: string;
}

/** Circular call-to-action link used across the home pages. */
export function RoundButton({
  href,
  children,
  variant = "default",
  className,
}: RoundButtonProps) {
  const wrapperClass =
    variant === "alt"
      ? "cs_round_btn_wrap cs_round_btn_wrap_style_2"
      : "cs_round_btn_wrap";
  return (
    <div className={`cs_circle_btn_wrap${className ? ` ${className}` : ""}`}>
      <div className={wrapperClass}>
        <Link className="cs_hero_btn cs_round_btn btn-item" to={href}>
          <span />
          {children}
        </Link>
      </div>
    </div>
  );
}
