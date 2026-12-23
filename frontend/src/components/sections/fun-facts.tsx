import { Counter } from "@/components/ui/counter";
import { SectionTitle } from "@/components/ui/section-title";
import { SpotlightList } from "@/components/ui/spotlight-list";
import { reveal } from "@/lib/reveal";
import type { FunFact } from "@/types/content";

interface FunFactsProps {
  facts: FunFact[];
  muted?: boolean;
  caption?: string;
  title?: string;
  className?: string;
}

export function FunFacts({
  facts,
  muted = false,
  caption,
  title,
  className,
}: FunFactsProps) {
  return (
    <section
      className={`stats p-tb-10${muted ? " cs-bg-secondary" : ""}${className ? ` ${className}` : ""}`}
      aria-label="Company statistics"
    >
      <div className="container">
        {caption && title ? (
          <div className="stats-head">
            <div className="row">
              <SectionTitle caption={caption} title={title} />
            </div>
          </div>
        ) : null}
        <SpotlightList className="stats-grid">
          {facts.map((fact, index) => {
            const label = fact.lines.join(" ");
            return (
              <li
                className="stat-card"
                key={`${label}-${index}`}
                data-spot=""
                {...reveal("fade-up", { duration: 800, delay: index * 120 })}
              >
                <div className="stat-top" aria-hidden="true">
                  <span className="stat-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="stat-pulse" />
                </div>
                <div className="stat-figure" aria-hidden="true">
                  <span className="stat-digits">
                    <Counter target={fact.target} />
                    {/* Invisible copy of the final number: reserves its width so nothing shifts while counting. */}
                    <span className="stat-ghost">{fact.target}</span>
                  </span>
                  {fact.suffix ? (
                    <span className="stat-suffix">{fact.suffix}</span>
                  ) : null}
                </div>
                <span className="visually-hidden">{`${fact.target}${fact.suffix ?? ""}`}</span>
                <div className="stat-rule" aria-hidden="true" />
                <p className="stat-label">{label}</p>
                <span className="stat-line" aria-hidden="true" />
              </li>
            );
          })}
        </SpotlightList>
      </div>
    </section>
  );
}
