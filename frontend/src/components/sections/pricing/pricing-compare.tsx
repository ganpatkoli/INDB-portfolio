import { Eyebrow } from "@/components/ui/eyebrow";
import { reveal } from "@/lib/reveal";
import type { PricingCompareGroup, PricingPlan } from "@/types/content";
import { CheckIcon } from "./check-icon";

interface PricingCompareProps {
  plans: PricingPlan[];
  groups: PricingCompareGroup[];
}

function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <>
        <CheckIcon />
        <span className="visually-hidden">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span className="cs-pricing-dash" aria-hidden>
          &mdash;
        </span>
        <span className="visually-hidden">Not included</span>
      </>
    );
  }
  return <>{value}</>;
}

/** Side-by-side comparison. The wrapper scrolls on small screens so the table never breaks the page width. */
export function PricingCompare({ plans, groups }: PricingCompareProps) {
  return (
    <section className="cs-pricing-section" aria-labelledby="compare-title">
      <div className="container">
        <div className="cs-pricing-compare-head">
          <Eyebrow variant="line" centered>
            Compare
          </Eyebrow>
          <h2 id="compare-title" {...reveal("fade-up")}>
            Plans side by side
          </h2>
        </div>
        <div
          className="cs-pricing-table-wrap"
          role="region"
          aria-labelledby="compare-title"
          tabIndex={0}
          {...reveal("fade-up")}
        >
          <table className="cs-pricing-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="visually-hidden">Feature</span>
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                    className={plan.featured ? "is-featured" : undefined}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.title}>
                <tr className="cs-pricing-group">
                  <th scope="colgroup" colSpan={plans.length + 1}>
                    {group.title}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td
                        key={`${row.label}-${plans[index]?.id ?? index}`}
                        className={plans[index]?.featured ? "is-featured" : undefined}
                      >
                        <Cell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
