import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { useSiteContent } from "@/lib/site-content";

function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("instagram")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes("linkedin")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (key.includes("facebook")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (key.includes("dribbble")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" />
        <path d="M8.5 3.2c3.8 4.6 5.8 9.9 6.8 17.5M3.2 10.6c5.8 0 11.4-.9 16.5-3.4M5.4 18.8c3.6-4.2 8.2-6.1 15.8-5.2" />
      </svg>
    );
  }
  if (key.includes("behance")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M3 7h5.5a3 3 0 0 1 0 6H3V7zm0 6h6a3 3 0 0 1 0 6H3v-6zM14.5 9.5h5M14 15.5c0-2.1 1.4-3.5 3.3-3.5s3.2 1.4 3.2 3.5H14c.1 1.9 1.3 3 3.2 3 1.2 0 2.1-.4 2.8-1.2" />
      </svg>
    );
  }
  if (key.includes("pinterest")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9.5 18.5 11.3 11m-.6 3c.7 1 1.8 1.5 3 1.2 2-.5 3.3-2.5 3.3-4.9 0-2.6-2.1-4.3-4.9-4.3-3.2 0-5.1 2.1-5.1 4.6 0 1.2.5 2.2 1.4 2.7" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M3 12h18M12 2.5a14 14 0 0 1 0 19M12 2.5a14 14 0 0 0 0 19" />
    </svg>
  );
}

const SERVICE_LINKS = [
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "CRM", href: "/services/crm-solutions" },
  { label: "PMS", href: "/services/pms-solutions" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "SaaS Software", href: "/services/saas-software" },
  { label: "IVR Solutions", href: "/services/ivr-solutions" },
  { label: "Customised Dialer", href: "/services/customised-dialer" },
  { label: "IT Staffing Services", href: "/services/it-staffing-services" },
];

export function Footer() {
  const {
    name,
    description,
    logo,
    socials,
    location,
    email,
    phone,
    footerLinks,
    copyright,
  } = useSiteContent().general;
  return (
    <footer className="cs-footer-container">
      <div className="container">
        <div className="cs-footer-grid">
          <div className="cs-footer-brand">
            <Link to="/" className="cs-footer-logo" aria-label={`${name} home`}>
              <Img src="/images/logo-footer.png" alt={name} width={logo.width} height={logo.height} />
            </Link>
            <p className="cs-footer-tagline">{description}</p>
            <div className="cs-footer-socials" aria-label="Social media">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon label={social.label} />
                </a>
              ))}
            </div>
          </div>

          <nav className="cs-footer-col" aria-label="Company links">
            <h6 className="cs-footer-heading">COMPANY</h6>
            <ul className="cs-footer-links">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="cs-footer-col" aria-label="Service links">
            <h6 className="cs-footer-heading">SERVICES</h6>
            <ul className="cs-footer-links">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="cs-footer-col cs-footer-contact">
            <h6 className="cs-footer-heading">GET IN TOUCH</h6>
            <div className="cs-footer-contact-list">
              {phone ? (
                <div className="cs-footer-contact-item">
                  <span>Direct Support</span>
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
                </div>
              ) : null}
              <div className="cs-footer-contact-item">
                <span>Email</span>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
              <div className="cs-footer-contact-item">
                <span>Location</span>
                <p>{location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="cs-footer-bottom">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
