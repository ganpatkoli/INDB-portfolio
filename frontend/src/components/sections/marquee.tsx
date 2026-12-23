import type { CSSProperties } from "react";

interface MarqueeProps {
  text: string;
  /** Custom separator. Leave out for the animated sparkle. */
  icon?: string;
  /** How many copies of the text make one loop. */
  repeat?: number;
  /** "default" is the compact band, "style-2" the oversized outline/gradient band. */
  variant?: "default" | "style-2";
}

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M12 0c.7 6.6 5.4 11.3 12 12-6.6.7-11.3 5.4-12 12-.7-6.6-5.4-11.3-12-12C6.6 11.3 11.3 6.6 12 0Z" />
    </svg>
  );
}

/**
 * Endless scrolling text band, driven by CSS only.
 * Two identical groups sit side by side and the track moves by exactly half its width,
 * so the loop never jumps whatever the text length. The second group is hidden from
 * assistive technology. Animation stops on hover and for users who prefer reduced motion.
 */
export function Marquee({ text, icon, repeat = 4, variant = "default" }: MarqueeProps) {
  const items = Array.from({ length: repeat }, (_, index) => index);
  const style = { "--marquee-elements": repeat } as CSSProperties;
  const suffix = variant === "style-2" ? " marquee-style-2" : "";

  const group = (hidden: boolean) => (
    <ul className="marquee-group" aria-hidden={hidden ? true : undefined}>
      {items.map((index) => (
        <li key={index} className="cs-marquee-content">
          <span className="marquee-text">{text}</span>
          <span className="marquee-sep" aria-hidden>
            {icon ?? <Sparkle />}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`marquee${suffix}`} role="marquee" aria-label={text}>
      <div className="marquee-viewport">
        <div className="marquee-track" style={style}>
          {group(false)}
          {group(true)}
        </div>
      </div>
    </div>
  );
}
