import { useLoaderData } from "react-router";
import { JsonLd } from "@/components/seo/json-ld";
import { Seo } from "@/components/seo/seo";
import { faqLd, seo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getFaqGroups } from "@/lib/content";

export async function loader() {
  return { groups: await getFaqGroups() };
}

export function Component() {
  const { groups } = useLoaderData<typeof loader>();

  return (
    <>
      <Seo {...seo.faq} />
      <PageHero
        title="Frequently Asked Questions"
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />
      {/* FAQPage structured data lets search engines show the answers directly. */}
      <JsonLd data={faqLd(groups)} />
      <section className="p-tb-10" aria-label="Questions and answers">
        <div className="container">
          {groups.map((group, index) => (
            <div className={index === 0 ? "" : "p-t-5"} key={group.title}>
              <Eyebrow variant="line">{group.title}</Eyebrow>
              <FaqSection items={group.items} />
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
