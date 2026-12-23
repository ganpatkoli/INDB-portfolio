import { Link } from "react-router";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { SpotlightList } from "@/components/ui/spotlight-list";
import { reveal } from "@/lib/reveal";
import type { Award } from "@/types/content";

interface AwardListProps {
  awards: Award[];
  className?: string;
}

export function AwardList({ awards, className }: AwardListProps) {
  return (
    <section
      className={`award-board p-tb-10${className ? ` ${className}` : ""}`}
      aria-labelledby="award-title"
    >
      <div className="container">
        <div className="award-board-head">
          <div className="heading-caption">
            <span>Award</span>
          </div>
          <div className="section-title">
            <h2 id="award-title">Our Award Achievement</h2>
          </div>
        </div>
        <SpotlightList className="award-board-list">
          {awards.map((award, index) => (
            <li
              className="award-row"
              key={award.name}
              data-spot=""
              {...reveal("fade-up", { duration: 800, delay: index * 100 })}
            >
              <span className="award-row-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="award-row-name">{award.name}</h3>
              <p className="award-row-text">{award.text}</p>
              <span className="award-row-date">{award.date}</span>
              <Link
                className="award-row-link"
                to={`/portfolio/${award.projectSlug}`}
                aria-label={`See project for ${award.name}`}
              >
                <span className="award-row-cta" aria-hidden="true">
                  See Project
                </span>
                <span className="award-row-arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </SpotlightList>
      </div>
    </section>
  );
}
