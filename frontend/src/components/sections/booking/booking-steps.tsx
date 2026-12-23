import { Eyebrow } from "@/components/ui/eyebrow";
import { reveal } from "@/lib/reveal";
import type { BookingStep } from "@/types/content";

interface BookingStepsProps {
  steps: BookingStep[];
}

/** Three numbered steps on a connecting line: what happens before, during and after you book. */
export function BookingSteps({ steps }: BookingStepsProps) {
  return (
    <section className="cs-book-section" aria-labelledby="book-steps-title">
      <div className="container">
        <div className="cs-pricing-compare-head">
          <Eyebrow variant="line" centered>
            What to expect
          </Eyebrow>
          <h2 id="book-steps-title" {...reveal("fade-up")}>
            Three steps, no pressure
          </h2>
        </div>
        <ol className="cs-book-steps">
          {steps.map((step) => (
            <li key={step.number} {...reveal("fade-up")}>
              <span className="cs-pricing-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
