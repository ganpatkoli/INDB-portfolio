import { Eyebrow } from "@/components/ui/eyebrow";
import { reveal } from "@/lib/reveal";
import type { PricingIncludedItem } from "@/types/content";

interface PricingIncludedProps {
  items: PricingIncludedItem[];
}

/** Split block: a sticky title on the left, a numbered grid of what every plan includes on the right. */
export function PricingIncluded({ items }: PricingIncludedProps) {
  return (
    <section className="cs-pricing-section" aria-labelledby="included-title">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="cs-pricing-sticky">
              <Eyebrow variant="line">Every plan</Eyebrow>
              <h2 id="included-title" {...reveal("fade-up")}>
                What you always get
              </h2>
              <p>
                No hidden extras and no tiers of care. The basics that make a project run
                well come with every plan.
              </p>
            </div>
          </div>
          <div className="col-lg-8">
            <ul className="cs-pricing-included">
              {items.map((item) => (
                <li key={item.number} {...reveal("fade-up")}>
                  <span className="cs-pricing-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
