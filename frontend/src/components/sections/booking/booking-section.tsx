import { Img } from "@/components/ui/img";
import { Eyebrow } from "@/components/ui/eyebrow";
import { reveal } from "@/lib/reveal";
import type { BookingContent } from "@/types/content";
import { BookingCard } from "./booking-card";

interface BookingSectionProps {
  content: BookingContent;
}

/** Split block: who you will talk to on the left, the booking card on the right. */
export function BookingSection({ content }: BookingSectionProps) {
  const { heading, accent, intro, host, details } = content;

  return (
    <section className="cs-book-section" aria-labelledby="book-title">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div className="cs-book-info cs-pricing-sticky">
              <Eyebrow>Open for new projects</Eyebrow>
              <h2 id="book-title" {...reveal("fade-up")}>
                {heading} <span className="cs-pricing-accent">{accent}</span>
              </h2>
              <p className="cs-book-intro">{intro}</p>

              <div className="cs-book-host">
                <Img src={host.image} alt="" width={311} height={351} sizes="64px" />
                <div>
                  <h3>{host.name}</h3>
                  <p>{host.role}</p>
                  <span>{host.note}</span>
                </div>
              </div>

              <ul className="cs-book-details">
                {details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-lg-7">
            <BookingCard content={content} />
          </div>
        </div>
      </div>
    </section>
  );
}
