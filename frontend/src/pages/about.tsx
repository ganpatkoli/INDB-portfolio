import { Link } from "react-router";
import { Seo } from "@/components/seo/seo";
import { PageHero } from "@/components/sections/page-hero";
import { Heading } from "@/components/sections/home/landing-sections";
import { reveal } from "@/lib/reveal";
import { rich, useSiteContent } from "@/lib/site-content";
import type { CSSProperties } from "react";
import { seo } from "@/lib/page-seo";

const VALUE_ICONS = [
  "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7zM9 12l2 2 4-4",
  "M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z",
  "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",
  "M4 13a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-1v-6h3M4 13v4a2 2 0 0 0 2 2h1v-6H4",
];

export function Component() {
  const { about_page: ap, images } = useSiteContent();
  const steps = ap.steps;
  return (
    <>
      <Seo {...seo.about} />
      <PageHero
        title={ap.heroTitle}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* 1. Intro: headline beside a photo with floating badges */}
      <section className="ab2-sec container">
        <div className="ab2-intro">
          <div className="ab2-intro-text">
            <Heading k="aboutIntro" label={ap.introLabel} ghost="About" align="left" motion="rise">
              {rich(ap.introHeading)}
            </Heading>
            <p {...reveal("fade-up", { delay: 150 })}>
              {ap.introText}
            </p>
            <Link className="ho-btn ho-btn-primary" to="/services" {...reveal("fade-up", { delay: 250 })}>
              {ap.introButton}
            </Link>
          </div>
          <div className="ab2-intro-visual" {...reveal("fade-up", { delay: 100 })}>
            <span className="ab2-ring" aria-hidden="true" />
            <img src={images.aboutPageImageBack} alt="A team planning a project around laptops" />
            <img className="ab2-small" src={images.aboutPageImageTop} alt="A designer reviewing app screens" loading="lazy" />
            {ap.tags.slice(0, 3).map((tag, i) => (
              <span key={tag} className={`ab2-badge ab2-badge-${"abc"[i]}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Scrolling service ribbon */}
      <div className="ab2-ribbon" aria-hidden="true">
        <div>
          {[...ap.services, ...ap.services, ...ap.services].map((service, i) => (
            <span key={i}>
              {service}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Facts */}
      <section className="ab2-sec container">
        <ul className="ab2-facts">
          {ap.facts.map((fact, i) => (
            <li key={fact.label} {...reveal("fade-up", { delay: i * 120 })}>
              <b>{fact.value}</b>
              <span>{fact.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Mission and vision as flip cards */}
      <section className="ab2-sec container">
        <Heading k="aboutPurpose" label="Why we exist" ghost="Purpose" align="center" motion="drop">
          {rich(ap.purposeHeading)}
        </Heading>
        <div className="ab2-flips">
          {ap.purpose.map((item, i) => (
            <div key={item.label} className="ab2-flip" tabIndex={0} {...reveal("fade-up", { delay: i * 120 })}>
              <div className="ab2-flip-in">
                <div className="ab2-face ab2-front">
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  <h3>{item.label}</h3>
                  <span>{ap.hoverHint}</span>
                </div>
                <div className="ab2-face ab2-back">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Values as a bento grid */}
      <section className="ab2-sec container">
        <Heading k="aboutValues" label="What we stand for" ghost="Values" align="center" motion="rise">
          {rich(ap.valuesHeading)}
        </Heading>
        <ul className="ab2-bento">
          {ap.values.map((value, i) => (
            <li key={value.title} style={{ "--d": `${i * 90}ms` } as CSSProperties} {...reveal("fade-up", { delay: i * 90 })}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={VALUE_ICONS[i]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Process stepper */}
      <section className="ab2-sec container">
        <Heading k="aboutProcess" label="How we work" ghost="Process" align="center" motion="side">
          {rich(ap.processHeading)}
        </Heading>
        <ol className="ab2-steps">
          {steps.map((step, i) => (
            <li key={step.number} {...reveal("fade-up", { delay: i * 110 })}>
              <b>{step.number}</b>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="ab2-sec container">
        <div className="au-cta" {...reveal("fade-up")}>
          <h2>Let’s talk about your next step</h2>
          <p>Tell us what you are trying to do. We will suggest where to start.</p>
          <div className="ho-actions">
            <Link className="ho-btn ho-btn-primary" to="/contact-us">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
