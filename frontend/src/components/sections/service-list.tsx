import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import type { Service } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface ServiceListProps {
  services: Service[];
}

/** Alternating image/text rows. Each service links to its details page. */
export function ServiceList({ services }: ServiceListProps) {
  return (
    <>
      {services.map((service, index) => {
        const imageFirst = index % 2 === 0;
        const image = (
          <div className="col-lg-6 col-sm-12">
            <div className={`services-img${imageFirst ? "" : " services-img-margin"}`}>
              <Img
                {...reveal(imageFirst ? "bounce-in-left" : "bounce-in-right", {
                  duration: 1500,
                })}
                src={service.image}
                alt={`${service.title} illustration`}
                width={480}
                height={621}
                sizes="(min-width: 992px) 50vw, 100vw"
              />
            </div>
          </div>
        );
        const content = (
          <div className="col-lg-6">
            <div className="service-content">
              <div
                className={`service-list-title ${imageFirst ? "marging-left-service" : "margin-right-service"}`}
              >
                <h2 {...reveal(imageFirst ? "fade-left" : "fade-right", { offset: 300 })}>
                  <Link to={`/services/${service.slug}`}>
                    {service.number}/ {service.title}
                  </Link>
                </h2>
              </div>
              <p>{service.text}</p>
              <div className="services-double-list-text">
                {service.columns.map((column, columnIndex) => (
                  <ul
                    key={columnIndex}
                    className={`services-column-left${columnIndex === 0 ? " margin-right-20px" : ""}`}
                  >
                    {column.map((item, itemIndex) => (
                      <li key={`${item}-${itemIndex}`}>+ {item}</li>
                    ))}
                  </ul>
                ))}
              </div>
              <div className="cs-service-actions">
                <Link
                  className="cs-pill-btn"
                  to={`/services/${service.slug}`}
                  aria-label={`View details: ${service.title}`}
                >
                  View Details
                  <span className="cs-pill-btn-icon" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14m-6-6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
                <Link className="cs-pill-link" to="/contact-us">
                  Get In Touch
                </Link>
              </div>
            </div>
          </div>
        );
        return (
          <section className="p-b-10" key={service.slug} aria-label={service.title}>
            <div className="container">
              <div className="row cs-item-middle">
                {imageFirst ? image : content}
                {imageFirst ? content : image}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
