import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { CircleText } from "@/components/ui/circle-text";
import type { ServiceHighlight } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface DigitalServicesProps {
  items: ServiceHighlight[];
  ringText: string;
}

export function DigitalServices({ items, ringText }: DigitalServicesProps) {
  return (
    <section className="p-tb-10" aria-labelledby="digital-services-title">
      <div className="container">
        <div className="row">
          <div className="col-lg-5 cs-services-text cs-gutter-20">
            <div>
              <div className="heading-caption">
                <span>Services</span>
              </div>
              <div className="section-title cs-service-title">
                <h2 id="digital-services-title">What We Can Do For Your Needs</h2>
              </div>
              <p>
                From search-friendly websites to polished mobile apps and consistent brand
                visuals, we cover the digital work that helps your business grow.
              </p>
            </div>
            <div className="cs-service-animated-text">
              <CircleText text={ringText} />
            </div>
          </div>
          <div className="col-lg-7">
            <div className="cs-services-list">
              {items.map((item, index) => (
                <div className="services-item" key={`${item.title}-${index}`}>
                  <div className="service-icon">
                    <Img src={item.icon} alt="" width={64} height={66} />
                  </div>
                  <div className="service-text">
                    <Link to={item.href}>
                      <h4 aria-level={3}>{item.title}</h4>
                    </Link>
                    <p>{item.text}</p>
                  </div>
                  <div
                    className="service-btn"
                    {...reveal("fade-left", { duration: 500 + index * 200 })}
                  >
                    <Link
                      className="svg-btn"
                      to={item.href}
                      aria-label={`Learn more: ${item.title}`}
                    >
                      <ArrowIcon />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
