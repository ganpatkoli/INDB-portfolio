import { Link } from "react-router";
import { JsonLd } from "@/components/seo/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { reveal } from "@/lib/reveal";
import type { FaqItem } from "@/types/content";

interface PricingFaqProps {
  items: FaqItem[];
}

/** Pricing questions: intro on the left, the shared accordion on the right. */
export function PricingFaq({ items }: PricingFaqProps) {
  return (
    <section
      className="cs-pricing-section cs-pricing-faq"
      aria-labelledby="pricing-faq-title"
    >
      {/* FAQPage structured data lets search engines show the answers directly. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="cs-pricing-sticky">
              <Eyebrow variant="line">Questions</Eyebrow>
              <h2 id="pricing-faq-title" {...reveal("fade-up")}>
                Pricing, answered
              </h2>
              <p>
                Still unsure which plan fits?{" "}
                <Link to="/contact-us">Send us a message</Link> and we will reply within
                one working day.
              </p>
            </div>
          </div>
          <div className="col-lg-8">
            <Accordion items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
