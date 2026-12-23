import { useLoaderData } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { FaqSection } from "@/components/sections/faq-section";
import { Heading } from "@/components/sections/home/landing-sections";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { getContactInfo, getContactOptions, getFaqs } from "@/lib/content";
import { reveal } from "@/lib/reveal";

export async function loader() {
  const [info, faqs, options] = await Promise.all([getContactInfo(), getFaqs(), getContactOptions()]);
  return { info, faqs, options };
}

const ICONS = {
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1",
  chat: "M4 20l1.4-4.2A8 8 0 1 1 8.4 18.8zM9 9c0 3 3 6 6 6l1.2-1.6-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
};

export function Component() {
  const { info, faqs, options } = useLoaderData<typeof loader>();
  const cards = [
    { icon: ICONS.mail, label: "Email us", value: info.email, href: `mailto:${info.email}` },
    { icon: ICONS.phone, label: "Call us", value: info.phone, href: `tel:${info.phone.replace(/[^+\d]/g, "")}` },
    {
      icon: ICONS.chat,
      label: "WhatsApp",
      value: info.phone,
      href: `https://wa.me/${info.phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hello INDB Tech Solutions, I would like to discuss a project.")}`,
    },
    { icon: ICONS.pin, label: "Visit us", value: info.address },
  ];

  return (
    <>
      <Seo {...seo.contactUs} />
      <PageHero
        title="Contact Us"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="ct-sec container" aria-label="Contact">
        <Heading k="contactIntro" label="Get in touch" ghost="Hello" align="left" motion="rise">
          {info.heading}
        </Heading>

        <div className="ct-grid">
          <div className="ct-info">
            <p {...reveal("fade-up")}>{info.intro}</p>
            <ul className="ct-cards">
              {cards.map((card, i) => {
                const body = (
                  <>
                    <span className="ct-ico">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d={card.icon} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="ct-txt">
                      <small>{card.label}</small>
                      <strong>{card.value}</strong>
                    </span>
                  </>
                );
                return (
                  <li key={card.label} {...reveal("fade-up", { delay: i * 100 })}>
                    {card.href ? (
                      <a href={card.href} {...(card.href.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {body}
                      </a>
                    ) : (
                      <div>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="ct-social" {...reveal("fade-up", { delay: 300 })}>
              {info.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="ct-form" {...reveal("fade-up", { delay: 150 })}>
            <ContactForm services={options.services} />
          </div>
        </div>
      </section>

      <section className="ct-sec container" aria-labelledby="faq-title">
        <Heading k="contactFaq" label="Good to know" ghost="FAQ" align="center" motion="drop">
          <span id="faq-title">Frequently asked questions</span>
        </Heading>
        <div className="ct-faq">
          <FaqSection items={faqs} />
        </div>
      </section>

      <Cta />
    </>
  );
}
