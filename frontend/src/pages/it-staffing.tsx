import { useSearchParams } from "react-router";
import { Seo } from "@/components/seo/seo";
import { Heading } from "@/components/sections/home/landing-sections";
import { PageHero } from "@/components/sections/page-hero";
import { ApplicationForm, RequirementForm } from "@/components/forms/staffing-forms";
import { seo } from "@/lib/page-seo";
import { reveal } from "@/lib/reveal";
import { rich, useSiteContent } from "@/lib/site-content";

export function Component() {
  const { staffing: s } = useSiteContent();
  const [params, setParams] = useSearchParams();
  const developer = params.get("for") === "developer";

  return (
    <>
      <Seo {...seo.itStaffing} />
      <PageHero title={s.heroTitle} crumbs={[{ label: "Home", href: "/" }, { label: "IT Staffing" }]} />

      <section className="st-sec container">
        <Heading label={s.introLabel} ghost="Talent" align="center" motion="rise">
          {rich(s.introHeading)}
        </Heading>
        <p className="st-lead">{s.introText}</p>
        <div className="st-models">
          {s.models.map((item, i) => (
            <article key={item.title} {...reveal("fade-up", { delay: i * 100 })}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="st-sec container" id="apply">
        <div className="st-tabs" role="group" aria-label="Who are you?">
          <button type="button" aria-pressed={!developer} onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>
            {s.companyTab}
          </button>
          <button type="button" aria-pressed={developer} onClick={() => setParams({ for: "developer" }, { replace: true, preventScrollReset: true })}>
            {s.developerTab}
          </button>
        </div>
        <div className="st-card">
          <h2>{developer ? s.developerHeading : s.companyHeading}</h2>
          <p>{developer ? s.developerNote : s.companyNote}</p>
          {developer ? (
            <ApplicationForm key="developer" button={s.developerButton} thanks={s.developerThanks} />
          ) : (
            <RequirementForm key="company" button={s.companyButton} thanks={s.companyThanks} />
          )}
        </div>
      </section>
    </>
  );
}
