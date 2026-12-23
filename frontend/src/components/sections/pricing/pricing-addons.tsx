import { Link } from "react-router";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { reveal } from "@/lib/reveal";
import type { PricingContent } from "@/types/content";

interface PricingAddonsProps {
  custom: PricingContent["custom"];
  addons: PricingContent["addons"];
}

/** Mixed block: a custom-quote panel next to a ruled list of add-on services. */
export function PricingAddons({ custom, addons }: PricingAddonsProps) {
  return (
    <section className="cs-pricing-section" aria-labelledby="custom-title">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div className="cs-pricing-custom" {...reveal("fade-up")}>
              <p className="cs-pricing-custom-eyebrow">{custom.eyebrow}</p>
              <h2 id="custom-title">{custom.heading}</h2>
              <p>{custom.text}</p>
              <Link className="cs-pricing-link cs-btn svg-btn" to={custom.href}>
                {custom.linkLabel}
                <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="cs-pricing-addons-head">
              <h3>Optional add-ons</h3>
              <span>Add to any plan</span>
            </div>
            <ul className="cs-pricing-addons">
              {addons.map((addon) => (
                <li key={addon.name} {...reveal("fade-up")}>
                  <div>
                    <h4>{addon.name}</h4>
                    <p>{addon.text}</p>
                  </div>
                  <span className="cs-pricing-addon-price">{addon.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
