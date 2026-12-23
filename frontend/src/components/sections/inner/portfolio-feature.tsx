import { Img } from "@/components/ui/img";

/** Featured case study above the project grid on /portfolio. */
export function PortfolioFeature() {
  return (
    <section className="p-t-10" aria-label="Featured project">
      <div className="container-fluid service-feature-width">
        <div className="row cs-item-middle cs-skills-wrapper">
          <div className="col-lg-6">
            <Img
              src="/images/portfolio-feature.jpg"
              alt="CRM application design preview"
              width={660}
              height={491}
              priority
              sizes="(min-width: 992px) 50vw, 100vw"
            />
          </div>
          <div className="col-lg-6">
            <div className="cs-portfolio-feature-content">
              <div className="project-feature-top">
                <div className="divider" />
                <h4 role="presentation">Project CRM by brain</h4>
                <p className="cs-paragraph-large">Management</p>
              </div>
              <div className="project-feature-bottom">
                <h2>CRM Application Design</h2>
                <p>
                  A complete CRM redesign for a growing sales team. We simplified the
                  dashboard, rebuilt the contact and pipeline views, and introduced a
                  consistent design system, so reps spend less time searching and more
                  time selling.
                </p>
                <p>
                  The project covered research, information architecture, interface design
                  and a handover kit for developers, and it shipped in three focused
                  phases.
                </p>
                <div className="line-100px bg-color-secondary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
