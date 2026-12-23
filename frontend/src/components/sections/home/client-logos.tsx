import { Img } from "@/components/ui/img";
import {
  CarouselArrows,
  CarouselCounter,
  CarouselRoot,
  CarouselTrack,
} from "@/components/ui/carousel";
import { clientBreakpoints } from "@/lib/carousel-presets";
import type { Client } from "@/types/content";

interface ClientLogosProps {
  clients: Client[];
  variant: "heading" | "arrows";
  heading?: string;
  caption?: string;
  title?: string;
}

export function ClientLogos({
  clients,
  variant,
  heading = "700+ Our Trusted Client",
  caption = "Trusted By",
  title = "Brands that believe in the work",
}: ClientLogosProps) {
  const withHeading = variant === "heading";

  if (withHeading) {
    const match = /^(\d[\w+,.]*)\s+(.*)$/.exec(heading);
    const sets = Array.from({ length: 6 }, (_, setIndex) => setIndex);

    return (
      <section className="cs-trusted" aria-labelledby="trusted-clients-title">
        <div className="container">
          <div className="cs-trusted-head">
            <h4 id="trusted-clients-title" aria-level={2}>
              {match ? (
                <>
                  <strong>{match[1]}</strong> {match[2]}
                </>
              ) : (
                heading
              )}
            </h4>
          </div>
        </div>
        <div className="cs-trusted-marquee">
          <div className="cs-trusted-track">
            {sets.map((setIndex) => (
              <ul
                className="cs-trusted-set"
                key={setIndex}
                aria-label={setIndex === 0 ? "Our clients" : undefined}
                aria-hidden={setIndex === 0 ? undefined : true}
              >
                {clients.map((client, index) => (
                  <li className="cs-trusted-item" key={`${client.name}-${index}`}>
                    <Img
                      src={client.image}
                      alt={setIndex === 0 ? client.name : ""}
                      width={client.width}
                      height={client.height}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const looped = clients.length >= 7 ? clients : [...clients, ...clients].slice(0, 7);

  return (
    <section className="client-band p-tb-10" aria-labelledby="client-band-title">
      <div className="container">
        <CarouselRoot>
          <div className="client-band-head">
            <div className="client-band-heading">
              <p className="client-band-caption">
                <span className="client-band-pulse" aria-hidden="true" />
                {caption}
              </p>
              <h2 id="client-band-title">{title}</h2>
            </div>
            <div className="client-band-controls">
              <CarouselCounter total={clients.length} className="client-band-count" />
              <CarouselArrows variant="ring" className="client-band-arrows" />
            </div>
          </div>
          <div className="client-band-stage">
            <CarouselTrack
              className="client-band-track"
              label="Clients"
              autoplayMs={3200}
              loop
              slidesPerView={1}
              breakpoints={clientBreakpoints}
              slides={looped.map((client, index) => (
                <figure className="client-tile" key={index}>
                  <span className="client-tile-index" aria-hidden="true">
                    {String((index % clients.length) + 1).padStart(2, "0")}
                  </span>
                  <Img
                    src={client.image}
                    alt={client.name}
                    width={client.width}
                    height={client.height}
                  />
                  <figcaption className="client-tile-name" aria-hidden="true">
                    {client.name}
                  </figcaption>
                </figure>
              ))}
            />
          </div>
        </CarouselRoot>
      </div>
    </section>
  );
}
