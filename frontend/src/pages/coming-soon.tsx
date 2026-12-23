import type { CSSProperties } from "react";
import { Link, useLoaderData } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { Img } from "@/components/ui/img";
import { Countdown } from "@/components/sections/coming-soon/countdown";
import { MarqueeStrip } from "@/components/sections/coming-soon/marquee-strip";
import { NotifyForm } from "@/components/sections/coming-soon/notify-form";
import { SoonStage } from "@/components/sections/coming-soon/soon-stage";
import { getComingSoonContent } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import "@/styles/coming-soon.scss";

export async function loader() {
  return { content: await getComingSoonContent() };
}

/** Fixed locale and zone, so every visitor sees the same launch date. */
function formatLaunchDate(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    date,
  );
}

/** "+18622739871" becomes "+1 862 273 9871". Other formats are shown as written. */
function formatPhone(phone: string): string {
  const match = /^\+1(\d{3})(\d{3})(\d{4})$/.exec(phone);
  return match ? `+1 ${match[1]} ${match[2]} ${match[3]}` : phone;
}

export function Component() {
  const { content } = useLoaderData<typeof loader>();
  const launchLabel = formatLaunchDate(content.launchDate);
  const progress = Math.min(100, Math.max(0, Math.round(content.progress)));
  const meterStyle = { "--soon-progress": `${progress}%` } as CSSProperties;

  return (
    <div className="cs-soon">
      <Seo {...seo.comingSoon} />
      <div className="cs-soon__bg" aria-hidden />

      <header className="cs-soon__top">
        <Link className="cs-soon__logo" to="/" aria-label={`${siteConfig.name} home`}>
          <Img
            src={siteConfig.logo.src}
            alt=""
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            priority
          />
        </Link>
        <p className="cs-soon__status">
          <span className="cs-soon__pulse" aria-hidden />
          {content.status}
          {launchLabel ? (
            <>
              {" "}
              <time dateTime={content.launchDate}>{launchLabel}</time>
            </>
          ) : null}
        </p>
        <a className="cs-soon__mail" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
      </header>

      <SoonStage className="cs-soon__hero">
        <h1 className="cs-soon__title">
          <span className="cs-soon__line">
            <span className="cs-soon__word cs-soon__word--outline">
              {content.headline.top}
            </span>
          </span>
          <span className="cs-soon__line cs-soon__line--b">
            <span className="cs-soon__word cs-soon__word--solid" data-soon-spot>
              {content.headline.bottom}
            </span>
          </span>
        </h1>

        <section className="cs-soon__panel" aria-label="Launch countdown">
          <Countdown target={content.launchDate} liveMessage={content.liveMessage} />
          <div className="cs-soon__meter" style={meterStyle}>
            <div className="cs-soon__meter-head">
              <span>Build progress</span>
              <span>{progress}%</span>
            </div>
            <div
              className="cs-soon__meter-bar"
              role="progressbar"
              aria-label="Build progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <span />
            </div>
          </div>
        </section>

        <p className="cs-soon__place">
          {siteConfig.name} Studio
          <br />
          {siteConfig.location}
        </p>
        <p className="cs-soon__intro">{content.intro}</p>
      </SoonStage>

      <MarqueeStrip words={content.marquee} />

      <div className="cs-soon__grid">
        <section
          className="cs-soon__col cs-soon__col--features"
          aria-labelledby="soon-features"
        >
          <h2 id="soon-features" className="cs-soon__h2">
            {content.featuresTitle}
          </h2>
          <ul className="cs-soon__features">
            {content.features.map((feature) => (
              <li key={feature.title}>
                <h3 className="cs-soon__h3">{feature.title}</h3>
                <p>{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          className="cs-soon__col cs-soon__col--notify"
          aria-labelledby="soon-notify"
        >
          <h2 id="soon-notify" className="cs-soon__notify-title">
            {content.notify.title}
          </h2>
          <p className="cs-soon__notify-text">{content.notify.text}</p>
          <NotifyForm
            label={content.notify.label}
            placeholder={content.notify.placeholder}
            button={content.notify.button}
            success={content.notify.success}
          />
        </section>

        <section
          className="cs-soon__col cs-soon__col--contact"
          aria-labelledby="soon-contact"
        >
          <h2 id="soon-contact" className="cs-soon__h2">
            {content.contactTitle}
          </h2>
          <address className="cs-soon__address">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            {siteConfig.phone ? (
              <a href={`tel:${siteConfig.phone}`}>{formatPhone(siteConfig.phone)}</a>
            ) : null}
          </address>
          <ul className="cs-soon__socials">
            {siteConfig.socials.slice(0, 4).map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="cs-soon__foot">
        <p>{siteConfig.copyright}</p>
        <Link to="/">View the current site</Link>
      </footer>
    </div>
  );
}
