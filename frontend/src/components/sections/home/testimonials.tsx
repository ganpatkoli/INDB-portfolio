import { Heading } from "@/components/sections/home/landing-sections";
import { rich, useSiteContent } from "@/lib/site-content";
import type { Testimonial } from "@/types/content";

/** Fills a row so the loop has no gap, even when there are only one or two testimonials. */
function fill(items: Testimonial[]): Testimonial[] {
  const out: Testimonial[] = [];
  while (out.length < 6) out.push(...items);
  return out;
}

/**
 * Two rows of cards moving in opposite directions. Shows only real testimonials from the admin
 * panel (Pages > Home > Testimonials); with none published the section is not rendered.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const { landing } = useSiteContent();
  if (!items.length) return null;
  const rows = [fill(items), fill([...items].reverse())];
  return (
    <section className="lp-section sx-wall" aria-label="Testimonials">
      <div className="container">
        <Heading k="homeTestimonials" label="Testimonials" ghost="Clients" align="left" motion="side">
          {rich(landing.testimonialsHeading)}
        </Heading>
      </div>
      {rows.map((row, r) => (
        <div className="sx-wall-row" key={r}>
          <div>
            {/* the list is repeated so the loop has no gap */}
            {[...row, ...row].map((item, i) => (
              <figure key={i} aria-hidden={r > 0 || i >= row.length}>
                <p>{item.quote.replace(/^[“"]|[”"]$/g, "")}</p>
                <figcaption>
                  <strong>{item.name}</strong>
                  {item.role || item.service ? (
                    <small>{[item.role, item.service].filter(Boolean).join(" · ")}</small>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

/**
 * Moving wall of the clients INDB has built for. These are project notes written by INDB, not
 * quotes from the clients, so they carry no quotation marks.
 */
export function ClientsWall() {
  const { landing } = useSiteContent();
  if (!landing.clients.length) return null;
  const base = fill(landing.clients.map((c) => ({ quote: c.text, name: c.name, role: c.role })));
  const rows = [base, [...base].reverse()];
  return (
    <section className="lp-section sx-wall" aria-label="Our clients">
      <div className="container">
        <Heading k="homeClients" label="Our clients" ghost="Clients" align="left" motion="side">
          {rich(landing.clientsHeading)}
        </Heading>
      </div>
      {rows.map((row, r) => (
        <div className="sx-wall-row" key={r}>
          <div>
            {[...row, ...row].map((item, i) => (
              <figure key={i} aria-hidden={r > 0 || i >= row.length}>
                <p>{item.quote}</p>
                <figcaption>
                  <strong>{item.name}</strong>
                  <small>{item.role}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
