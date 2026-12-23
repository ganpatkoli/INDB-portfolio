import { useLoaderData, Link } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { Heading } from "@/components/sections/home/landing-sections";
import { PageHero } from "@/components/sections/page-hero";
import { getProcessSteps, getServices } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import type { CSSProperties } from "react";

export async function loader() {
  const [steps, services] = await Promise.all([getProcessSteps(), getServices()]);
  return { steps, services };
}

export function Component() {
  const { steps, services } = useLoaderData<typeof loader>();
  return (
    <>
      <Seo {...seo.services} />
      <PageHero
        title="Services"
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="sv-sec container">
        <Heading k="servicesPage" label="What we do" ghost="Services" align="left" motion="rise">
          Nine services. <em>One team.</em>
        </Heading>

        {/* Quick index: jump to a service */}
        <ul className="sv-chips" {...reveal("fade-up")}>
          {services.map((service) => (
            <li key={service.slug}>
              <a href={`#${service.slug}`}>
                <small>{service.number}</small>
                {service.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Stacked cards: each one slides over the previous while you scroll */}
        <div className="sv-stack">
          {services.map((service, i) => (
            <article
              key={service.slug}
              id={service.slug}
              className="sv-card"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="sv-num" aria-hidden="true">
                {service.number}
              </span>
              <div className="sv-body">
                <h2>
                  <Link to={`/services/${service.slug}`}>{service.title}</Link>
                </h2>
                <p>{service.text}</p>
                <ul className="sv-points">
                  {service.columns.flat().map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link className="sv-more" to={`/services/${service.slug}`}>
                  View details <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="sv-pic">
                <img src={service.image} alt={`${service.title} illustration`} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sv-sec container">
        <Heading k="servicesProcess" label="How we work" ghost="Process" align="center" motion="drop">
          From first call to <em>go-live</em>
        </Heading>
        <ol className="sv-steps">
          {steps.map((step, i) => (
            <li key={step.number} {...reveal("fade-up", { delay: i * 100 })}>
              <b>{step.number}</b>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Cta />
    </>
  );
}
