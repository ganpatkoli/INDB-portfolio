import { Img } from "@/components/ui/img";
import { MovingText } from "@/components/sections/home/moving-text";
import type { ServiceDetailIntro, ServiceDetailSection } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface BulletColumnProps {
  items: string[];
  tone: "primary" | "secondary";
  className?: string;
}

function BulletColumn({ items, tone, className }: BulletColumnProps) {
  return (
    <ul
      className={`service-list-text-container p-t-5${className ? ` ${className}` : ""}`}
    >
      {items.map((item, index) => (
        <li className="service-list-text" key={`${item}-${index}`}>
          <div className={`cs-dot-primary bg-color-${tone}`} aria-hidden />
          <p className="cs-paragraph-large">{item}</p>
        </li>
      ))}
    </ul>
  );
}

interface ServiceDetailProps {
  /** Scrolling outline text between the intro and the detail rows. */
  movingLines: string[];
  intro: ServiceDetailIntro;
  sections: ServiceDetailSection[];
}

export function ServiceDetail({ movingLines, intro, sections }: ServiceDetailProps) {
  return (
    <>
      <section className="p-tb-10" aria-label="Service details">
        <div className="container">
          <div className="row cs-item-middle">
            <div className="col-lg-6">
              <div className="service-info-text">
                <h2 {...reveal("fade-up", { duration: 700 })}>{intro.title}</h2>
                <div className="service-list-text">
                  <BulletColumn
                    items={intro.columns[0] ?? []}
                    tone="primary"
                    className="service-left-list"
                  />
                  <BulletColumn items={intro.columns[1] ?? []} tone="secondary" />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <Img
                src={intro.image}
                alt=""
                width={664}
                height={743}
                priority
                sizes="(min-width: 992px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>
      <MovingText lines={movingLines} separator="none" wrapClassName="" />
      {sections.map((section, index) => (
        <section className={index === 0 ? "p-tb-10" : "p-b-10"} key={section.title}>
          <div className="container">
            <div className="row cs-item-middle">
              <div className="col-lg-7">
                <div className="service-details-row-left">
                  <div className="service-details-img" {...reveal("zoom-in-right")}>
                    <Img
                      src={section.image}
                      alt=""
                      width={256}
                      height={330}
                      sizes="(min-width: 992px) 25vw, 90vw"
                    />
                  </div>
                  <BulletColumn
                    items={section.items}
                    tone={index % 2 === 0 ? "primary" : "secondary"}
                  />
                </div>
              </div>
              <div className="col-lg-5">
                <div className="service-details-row-right">
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className={paragraphIndex === 0 && index > 1 ? "p-b-2" : undefined}
                    >
                      {paragraph}
                    </p>
                  ))}
                  <div className="service-details-row-divider bg-color-primary" />
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
