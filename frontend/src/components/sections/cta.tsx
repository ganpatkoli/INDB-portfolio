import { Link } from "react-router";
import { rich, useSiteContent } from "@/lib/site-content";
import { reveal } from "@/lib/reveal";

/** Closing call to action on the inner pages: big headline on the left, contact options on the right. */
export function Cta() {
  const { cta, general } = useSiteContent();
  const { eyebrow, heading, linkLabel, href } = cta;

  return (
    <section className="cta2-sec">
      <div className="container">
        <div className="cta2" {...reveal("fade-up", { duration: 700 })}>
          <span className="cta2-ghost" aria-hidden="true">
            INDB
          </span>
          <div className="cta2-text">
            <p className="about-duo-caption">
              <span className="about-duo-pulse" />
              {eyebrow}
            </p>
            <h2>
              {rich(heading)}
            </h2>
          </div>
          <div className="cta2-actions">
            <Link className="cta2-btn" to={href}>
              {linkLabel}
              <span aria-hidden="true">↗</span>
            </Link>
            <a className="cta2-mail" href={`mailto:${general.email}`}>
              {general.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
