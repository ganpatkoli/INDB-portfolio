import { ContactForm } from "@/components/forms/contact-form";
import type { ContactInfo } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface ContactIntroProps {
  info: ContactInfo;
  services: readonly string[];
}

export function ContactIntro({ info, services }: ContactIntroProps) {
  return (
    <section className="p-tb-10" aria-label="Contact">
      <div className="container">
        <div className="row cs-item-middle">
          <div className="col-lg-6 col-sm-12">
            <div className="cs-contact-page-content">
              <h2 {...reveal("zoom-in")}>{info.heading}</h2>
              <p>{info.intro}</p>
              <div className="member-contact-info">
                <div className="contact-details">
                  <p>Contact Details</p>
                  <p className="color-white margin-0">
                    <a href={`mailto:${info.email}`}>{info.email}</a>
                  </p>
                  <p className="color-white margin-0">
                    <a href={`tel:${info.phone.replace(/[^+\d]/g, "")}`}>{info.phone}</a>
                  </p>
                </div>
                <div className="contact-address">
                  <p>Address</p>
                  <p className="color-white margin-0">{info.address}</p>
                </div>
              </div>
              <div className="member-social-link">
                <p>Social</p>
                <div className="member-details-social">
                  {info.socials.map((social) => (
                    <a
                      className="cs-btn"
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <p>{social.label}</p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-sm-12" {...reveal("zoom-in")}>
            <ContactForm services={services} />
          </div>
        </div>
      </div>
    </section>
  );
}
