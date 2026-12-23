import { Link } from "react-router";
import { ArrowSmallIcon } from "@/components/ui/arrow-icon";
import { Eyebrow } from "@/components/ui/eyebrow";
import { reveal } from "@/lib/reveal";
import { siteConfig } from "@/lib/site-config";

/** Three ways to reach the team without booking: email, phone and the contact form. */
export function BookingChannels() {
  const { email, phone } = siteConfig;
  const channels = [
    { label: "Email us", value: email, href: `mailto:${email}` },
    ...(phone
      ? [{ label: "Call us", value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` }]
      : []),
    { label: "Write a message", value: "Use the contact form", href: "/contact-us" },
  ];

  return (
    <section className="cs-book-section" aria-labelledby="book-channels-title">
      <div className="container">
        <div className="row cs-item-middle">
          <div className="col-lg-4">
            <Eyebrow variant="line">Prefer another way?</Eyebrow>
            <h2 id="book-channels-title" {...reveal("fade-up")}>
              Not ready to book?
            </h2>
            <p>
              Reach us the way that suits you. We answer every message within one working
              day.
            </p>
          </div>
          <div className="col-lg-8">
            <ul className="cs-book-channels">
              {channels.map((channel) => (
                <li key={channel.label} {...reveal("fade-up")}>
                  <Link to={channel.href}>
                    <span className="cs-book-channel-label">{channel.label}</span>
                    <strong>{channel.value}</strong>
                    <ArrowSmallIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
