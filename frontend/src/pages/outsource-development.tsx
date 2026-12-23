import { Link } from "react-router";
import { JsonLd } from "@/components/seo/json-ld";
import { Seo } from "@/components/seo/seo";
import { Heading } from "@/components/sections/home/landing-sections";
import { PageHero } from "@/components/sections/page-hero";
import { FaqSection } from "@/components/sections/faq-section";
import { faqLd, seo } from "@/lib/page-seo";
import { reveal } from "@/lib/reveal";
import { rich, useSiteContent } from "@/lib/site-content";

export function Component() {
  const { offshore: o } = useSiteContent();
  return (
    <>
      <Seo {...seo.outsource} />
      <JsonLd data={faqLd([{ title: "Outsourcing", items: o.faqs }])} />
      <PageHero
        title={o.heroTitle}
        crumbs={[{ label: "Home", href: "/" }, { label: "Outsource development" }]}
      />

      <section className="of-sec container">
        <Heading label={o.introLabel} ghost="Offshore" align="left" motion="rise">
          {rich(o.introHeading)}
        </Heading>
        <p className="of-lead" {...reveal("fade-up")}>
          {o.introText}
        </p>
        <ul className="of-badges">
          {o.assurances.map((item, i) => (
            <li key={item.title} {...reveal("fade-up", { delay: i * 100 })}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
        <Link className="ho-btn ho-btn-primary" to="/contact-us">
          {o.primaryButton}
        </Link>
      </section>

      <section className="of-sec container">
        <Heading label="What we build" ghost="Build" align="center" motion="drop">
          {rich(o.buildHeading)}
        </Heading>
        <div className="of-grid of-grid-4">
          {o.build.map((item, i) => (
            <Link key={item.title} to={item.href} className="of-card" {...reveal("fade-up", { delay: i * 90 })}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="of-sec container">
        <Heading label="Why India" ghost="Why" align="center" motion="rise">
          {rich(o.whyHeading)}
        </Heading>
        <div className="of-grid">
          {o.why.map((item, i) => (
            <div key={item.title} className="of-card" {...reveal("fade-up", { delay: i * 90 })}>
              <b>{String(i + 1).padStart(2, "0")}</b>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="of-sec container">
        <Heading label="Process" ghost="Process" align="center" motion="side">
          {rich(o.stepsHeading)}
        </Heading>
        <ol className="of-steps">
          {o.steps.map((item, i) => (
            <li key={item.title} {...reveal("fade-up", { delay: i * 100 })}>
              <b>{i + 1}</b>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="of-sec container">
        <Heading label="FAQ" ghost="FAQ" align="center" motion="drop">
          {rich(o.faqHeading)}
        </Heading>
        <div className="of-faq">
          <FaqSection items={o.faqs} />
        </div>
      </section>

      <section className="of-sec container">
        <div className="au-cta" {...reveal("fade-up")}>
          <h2>{o.ctaHeading}</h2>
          <p>{o.ctaText}</p>
          <div className="ho-actions">
            <Link className="ho-btn ho-btn-primary" to="/contact-us">
              {o.ctaButton}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
