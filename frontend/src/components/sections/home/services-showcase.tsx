import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { Heading } from "@/components/sections/home/landing-sections";
import { rich, useSiteContent } from "@/lib/site-content";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Small animated drawing for each service, made only of CSS shapes. */
function Art({ index }: { index: number }) {
  const bits = (n: number, render?: (i: number) => ReactNode) =>
    Array.from({ length: n }, (_, i) => (
      <b key={i} style={order(i)}>
        {render?.(i)}
      </b>
    ));
  const art = [
    bits(12, (i) => [1, 2, 3, 4, 5, 6, 7, 8, 9, "*", 0, "#"][i]),
    bits(5),
    bits(5),
    <>
      <u />
      {bits(3)}
    </>,
    bits(13),
    bits(3, (i) => ["✎", "⚙", "✓"][i]),
    <>
      <u />
      {bits(4)}
    </>,
    bits(5, (i) => ["♥", "@", "★", "↗", "#"][i]),
    bits(5),
  ];
  return (
    <div className={`sc-art sc-art-${index}`} aria-hidden="true">
      {art[index]}
    </div>
  );
}

/* ---------- Cards with a live illustration each ---------- */

function Live() {
  const { landing } = useSiteContent();
  return (
    <div className="sc-live">
      {landing.services.map((s) => (
        <Link key={s.slug} to={`/services/${s.slug}`}>
          <Art index={s.art} />
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </Link>
      ))}
    </div>
  );
}

export function ServicesShowcase() {
  const { landing } = useSiteContent();
  return (
    <section className="lp-section sc" aria-label="Services">
      <div className="container">
        <Heading k="homeServices" label="What we do" ghost="Services" align="left">
          {rich(landing.servicesHeading)}
        </Heading>
        <Live />
      </div>
    </section>
  );
}
