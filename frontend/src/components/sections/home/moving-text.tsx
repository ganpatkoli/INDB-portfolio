interface MovingTextProps {
  lines: string[];
  /** Separator between repeats. "ring" draws the yellow double circle, "none" uses the text as written. */
  separator?: "ring" | "none";
  /** Classes for the outer wrapper. The digital agency page adds its own background and spacing. */
  wrapClassName?: string;
}

function Ring() {
  return (
    <svg
      width="31"
      height="31"
      viewBox="0 0 31 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="15.5" cy="15.6399" r="6.5" stroke="#FF8A4C" strokeWidth="2" />
      <circle cx="15.5" cy="15.5" r="14.5" stroke="#FF8A4C" strokeWidth="2" />
    </svg>
  );
}

/** Large outlined text that scrolls sideways. CSS only; stops for reduced motion. */
export function MovingText({
  lines,
  separator = "ring",
  wrapClassName = "cs-bg-secondary p-t-10 p-b-5",
}: MovingTextProps) {
  return (
    <div className={`cs_moving_section_wrap${wrapClassName ? ` ${wrapClassName}` : ""}`}>
      <div className="cs_moving_section_in" aria-label={lines.join(". ")} role="img">
        {lines.map((line, index) => (
          <div
            className="cs_moving_section"
            key={`${line}-${index}`}
            aria-hidden={index > 0 ? true : undefined}
          >
            <span>
              {separator === "ring" ? (
                <>
                  {line} <Ring /> {line} <Ring />
                </>
              ) : (
                line
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
