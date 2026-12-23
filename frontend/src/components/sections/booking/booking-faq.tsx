import { JsonLd } from "@/components/seo/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { reveal } from "@/lib/reveal";
import type { FaqItem } from "@/types/content";

interface BookingFaqProps {
  items: FaqItem[];
}

/** Questions about the call: intro on the left, the shared accordion on the right. */
export function BookingFaq({ items }: BookingFaqProps) {
  return (
    <section className="cs-book-section cs-book-last" aria-labelledby="book-faq-title">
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
              <Eyebrow variant="line">Good to know</Eyebrow>
              <h2 id="book-faq-title" {...reveal("fade-up")}>
                Before you book
              </h2>
              <p>The short answers to what people usually ask us first.</p>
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
