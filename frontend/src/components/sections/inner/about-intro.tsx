import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { Fragment, type CSSProperties } from "react";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { Counter } from "@/components/ui/counter";
import { reveal } from "@/lib/reveal";
import type { AboutBlock } from "@/types/content";

interface AboutIntroProps {
  content: AboutBlock;
}

/**
 * About page intro. An arched photo and a round photo on the left, the story on the right.
 * The title rises word by word, the photos are uncovered with a wipe, and a ring of text turns
 * around the experience number (see `_about-intro.scss`). Everything is visible without
 * JavaScript, and prefers-reduced-motion removes the motion.
 */
export function AboutIntro({ content }: AboutIntroProps) {
  const { badge, signature, cta, caption } = content;
  const words = content.title.split(" ");
  const [lead, ...rest] = content.paragraphs;

  return (
    <section className="about-intro p-t-10" aria-labelledby="about-title">
      <div className="container">
        <div className="about-intro-grid">
          <div
            className="about-intro-visual"
            {...reveal("fade-up", { duration: 1, offset: 100 })}
          >
            <div className="about-intro-arch">
              <div className="about-intro-media">
                <Img
                  src={content.imageBack}
                  alt=""
                  width={565}
                  height={515}
                  sizes="(min-width: 992px) 45vw, 100vw"
                />
              </div>
            </div>
            <div className="about-intro-round">
              <div className="about-intro-round-frame">
                <div className="about-intro-media">
                  <Img
                    src={content.imageTop}
                    alt=""
                    width={305}
                    height={326}
                    sizes="(min-width: 992px) 22vw, 220px"
                  />
                </div>
              </div>
            </div>
            {badge ? (
              <div className="about-intro-badge">
                <svg
                  className="about-intro-ring"
                  viewBox="0 0 120 120"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <path
                      id="about-intro-ring-path"
                      d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0"
                    />
                  </defs>
                  <text textLength="284" lengthAdjust="spacing">
                    <textPath href="#about-intro-ring-path">{badge.ringText}</textPath>
                  </text>
                </svg>
                <span className="about-intro-badge-num" aria-hidden="true">
                  <Counter target={badge.target} />
                  {badge.suffix ? <span>{badge.suffix}</span> : null}
                </span>
                <span className="visually-hidden">{`${badge.target}${badge.suffix ?? ""} years of experience`}</span>
              </div>
            ) : null}
          </div>

          <div className="about-intro-content">
            {caption ? (
              <p className="about-intro-caption">
                <span aria-hidden="true" />
                {caption}
              </p>
            ) : null}
            <h2
              id="about-title"
              className="about-intro-title"
              {...reveal("fade-up", { duration: 1, offset: 120 })}
            >
              {words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="about-intro-word">
                    <span style={{ "--i": index } as CSSProperties}>{word}</span>
                  </span>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              ))}
            </h2>
            <div
              className="about-intro-body"
              {...reveal("fade-up", { duration: 900, delay: 250 })}
            >
              {lead ? <p className="about-intro-lead">{lead}</p> : null}
              {rest.map((paragraph, index) => (
                <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
              ))}
              {signature || cta ? (
                <div className="about-intro-foot">
                  {signature ? (
                    <p className="about-intro-sign">
                      <strong>{signature.name}</strong>
                      <span>{signature.role}</span>
                    </p>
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
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
