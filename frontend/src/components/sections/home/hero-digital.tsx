import { Link } from "react-router";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import type { DigitalHeroContent } from "@/types/home";

interface HeroDigitalProps {
  content: DigitalHeroContent;
}

// Board traces running from the edges into the middle
const TRACES = [
  "M0 120H190L250 180H420", "M0 300H120L170 350H430", "M0 520H260L330 450H450",
  "M160 700V590L260 490H440", "M1200 100H1000L930 170H780", "M1200 320H1090L1040 370H770",
  "M1200 540H940L870 470H750", "M1040 700V600L940 500H760", "M420 0V90L500 170V240",
  "M780 0V90L700 170V240",
];

export function Circuit() {
  return (
    <svg className="ho-circuit" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {TRACES.map((d, i) => (
        <g key={d}>
          <path d={d} className="ho-trace" />
          <path d={d} className="ho-pulse-line" pathLength={100} style={{ animationDelay: `${-i * 0.47}s` }} />
          <circle cx={d.slice(1).split(/[ HVL]/)[0]} cy={d.split(/[ HVL]/)[1]} r="7" className="ho-node" />
        </g>
      ))}
    </svg>
  );
}

function Copy({ content }: HeroDigitalProps) {
  return (
    <div className="ho-copy">
      <h1 className="ho-title">
        {content.words.map((word, index) => (
          <span key={`${word.text}-${index}`} className={word.focus ? "ho-accent" : undefined}>
            {word.text}{" "}
          </span>
        ))}
      </h1>
      <p className="ho-lead">{content.text}</p>
      <div className="ho-actions">
        <Link className="ho-btn ho-btn-primary" to={content.buttonHref}>
          {content.buttonLabel}
          <span className="ho-arrow" aria-hidden="true">
            <ArrowIcon />
          </span>
        </Link>
      </div>
    </div>
  );
}

export function HeroDigital({ content }: HeroDigitalProps) {
  return (
    <section className="ho" aria-label="Hero">
      <Circuit />
      <div className="ho-inner container">
        <Copy content={content} />
      </div>
    </section>
  );
}
