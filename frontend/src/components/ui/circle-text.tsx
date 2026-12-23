import { useId } from "react";
import { reveal } from "@/lib/reveal";

interface CircleTextProps {
  text: string;
  /** Fade the ring in when it scrolls into view. */
  animate?: boolean;
}

/** Rotating text ring with an arrow in the middle. Decorative. */
export function CircleText({ text, animate = false }: CircleTextProps) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 200 200"
      width="200"
      height="200"
      xmlns="http://www.w3.org/2000/svg"
      className="link__svg"
      aria-hidden
      {...(animate ? reveal("fade-up", { duration: 1000 }) : {})}
    >
      <path
        id={id}
        className="link__path"
        d="M 20, 100 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
        stroke="none"
        fill="none"
      />
      <path
        className="link__arrow"
        d="M 75 100 L 125 100 L 110 85 M 125 100 L 110 115"
        fill="none"
      />
      <text className="link__text">
        <textPath href={`#${id}`} stroke="none">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
