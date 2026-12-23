import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { Fragment, type CSSProperties } from "react";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Counter } from "@/components/ui/counter";
import { reveal } from "@/lib/reveal";
import { useSiteContent } from "@/lib/site-content";
import type { FunFact } from "@/types/content";

interface AboutSplitProps {
  title: string;
  paragraphs: string[];
  /** Uses the secondary section background. */
  muted?: boolean;
  /** Small label above the title. */
  caption?: string;
  /** Oversized outlined word behind the section. Decorative. */
  ghost?: string;
  /** Short selling points shown as a numbered list under the text. */
  points?: string[];
  /** A number shown on a floating card over the photos, e.g. years of experience. */
  badge?: FunFact;
  /** Optional button under the list. */
  cta?: { label: string; href: string };
}

/**
 * Text on the left, two overlapping photos on the right. Shared by the home and digital pages.
 * The title rises word by word and the photos are uncovered with a wipe when they scroll into
 * view (see `reveal` and `_about-duo.scss`); nothing is hidden without JavaScript.
 */
export function AboutSplit({
  title,
  paragraphs,
  muted = false,
  caption = "About Us",
  ghost = "About",
  points,
  badge,
  cta,
}: AboutSplitProps) {
  const { images } = useSiteContent();
  const words = title.split(" ");

  return (
    <section
      className={`about-duo stroke-hover p-tb-10${muted ? " cs-bg-secondary" : ""}`}
      aria-labelledby="about-split-title"
    >
      <span className="about-duo-ghost stroke-text" aria-hidden="true">
        {ghost}
      </span>
      <div className="container">
        <div className="about-duo-grid">
          <div className="about-duo-content">
            <p className="about-duo-caption">
              <span className="about-duo-pulse" aria-hidden="true" />
              {caption}
            </p>
            <h2
              id="about-split-title"
              className="about-duo-title"
              {...reveal("fade-up", { duration: 1, offset: 120 })}
            >
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="about-duo-word">
                    <span style={{ "--i": index } as CSSProperties}>{word}</span>
                  </span>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h2>
            <div
              className="about-duo-body"
              {...reveal("fade-up", { duration: 900, delay: 250 })}
            >
              <div className="about-duo-text">
                {paragraphs.map((text, index) => (
                  <p
                    className={index === 0 ? "about-duo-lead" : undefined}
                    key={`${index}-${text.slice(0, 24)}`}
                  >
                    {text}
                  </p>
                ))}
              </div>
              {points && points.length > 0 ? (
                <ul className="about-duo-points">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
              {cta ? (
                <Link className="about-duo-cta" to={cta.href}>
                  <span className="about-duo-cta-label">{cta.label}</span>
                  <span className="about-duo-cta-arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </Link>
              ) : null}
            </div>
          </div>

          <div
            className="about-duo-visual"
            {...reveal("fade-up", { duration: 1, offset: 100 })}
          >
            <span className="about-duo-orbit" aria-hidden="true" />
            <div className="about-duo-back">
              <div className="about-duo-media">
                <Img
                  src={images.aboutImageBack}
                  alt=""
                  width={565}
                  height={515}
                  sizes="(min-width: 992px) 45vw, 100vw"
                />
              </div>
            </div>
            <div className="about-duo-top">
              <div className="about-duo-top-frame">
                <div className="about-duo-media">
                  <Img
                    src={images.aboutImageTop}
                    alt=""
                    width={305}
                    height={326}
                    sizes="(min-width: 992px) 25vw, 305px"
                  />
                </div>
              </div>
            </div>
            {badge ? (
              <div className="about-duo-badge">
                <span className="about-duo-badge-num" aria-hidden="true">
                  <Counter target={badge.target} />
                  {badge.suffix ? <span>{badge.suffix}</span> : null}
                </span>
                <span className="visually-hidden">{`${badge.target}${badge.suffix ?? ""}`}</span>
                <span className="about-duo-badge-label">{badge.lines.join(" ")}</span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
