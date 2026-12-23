import { Link } from "react-router";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { reveal } from "@/lib/reveal";
import type { BillingMode, PricingContent } from "@/types/content";
import { CheckIcon } from "./check-icon";

interface PricingPlansProps {
  content: Pick<PricingContent, "heading" | "accent" | "intro" | "plans">;
}

const MODES: { id: BillingMode; label: string }[] = [
  { id: "project", label: "Fixed project" },
  { id: "retainer", label: "Monthly retainer" },
];

const usd = new Intl.NumberFormat("en-US");

/** Intro, billing toggle and the three plan cards. The toggle swaps every price at once. */
export function PricingPlans({ content }: PricingPlansProps) {
  const { heading, accent, intro, plans } = content;
  const [mode, setMode] = useState<BillingMode>("project");

  return (
    <section className="cs-pricing-section" aria-labelledby="pricing-title">
      <div className="container">
        <div className="row cs-pricing-head">
          <div className="col-lg-7">
            <Eyebrow variant="line">Pricing</Eyebrow>
            <h2 id="pricing-title" {...reveal("fade-up")}>
              {heading} <span className="cs-pricing-accent">{accent}</span>
            </h2>
          </div>
          <div className="col-lg-5">
            <p className="cs-pricing-intro">{intro}</p>
            <div
              className="cs-pricing-toggle"
              role="group"
              aria-label="Billing type"
              data-mode={mode}
            >
              {MODES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={mode === item.id}
                  onClick={() => setMode(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="cs-pricing-grid">
          {plans.map((plan) => {
            const price = plan.prices[mode];
            return (
              <article
                key={plan.id}
                className={`cs-pricing-card${plan.featured ? " is-featured" : ""}`}
                aria-labelledby={`plan-${plan.id}`}
                {...reveal("fade-up")}
              >
                <div className="cs-pricing-card-top">
                  <h3 id={`plan-${plan.id}`}>{plan.name}</h3>
                  {plan.badge ? (
                    <span className="cs-pricing-badge">{plan.badge}</span>
                  ) : null}
                </div>
                <p className="cs-pricing-tagline">{plan.tagline}</p>

                {/* Re-keyed on every switch so the number animates in again. */}
                <div
                  className="cs-pricing-price"
                  key={`${plan.id}-${mode}`}
                  aria-live="polite"
                >
                  <span className="cs-pricing-currency">$</span>
                  <span className="cs-pricing-amount">{usd.format(price.amount)}</span>
                  <span className="cs-pricing-period">{price.period}</span>
                </div>
                <p className="cs-pricing-note">{price.note}</p>

                <ul className="cs-pricing-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <CheckIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link className="cs-pricing-btn" to={plan.ctaHref}>
                  {plan.ctaLabel}
                  <ArrowIcon />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
