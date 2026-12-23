import { Children, Fragment, isValidElement, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";
import { reveal } from "@/lib/reveal";
import { rich, useSiteContent } from "@/lib/site-content";

type Part = { text: string; accent: boolean };

/** Splits a heading into words so each one can rise into place. Text inside <em> stays highlighted. */
function toWords(children: ReactNode): Part[][] {
  const words: Part[][] = [];
  let current: Part[] = [];
  const flush = () => {
    if (current.length) words.push(current);
    current = [];
  };
  Children.forEach(children, (node) => {
    if (isValidElement<{ children?: ReactNode }>(node)) {
      current.push({ text: String(node.props.children ?? ""), accent: true });
      return;
    }
    for (const token of String(node ?? "").split(/(\s+)/)) {
      if (/^\s+$/.test(token)) flush();
      else if (token) current.push({ text: token, accent: false });
    }
  });
  flush();
  return words;
}

interface HeadingProps {
  label: string;
  children: ReactNode;
  /** Oversized outlined word behind the heading. Decorative. */
  ghost?: string;
  align?: "left" | "center" | "right";
  /** Where the words come from as the heading appears. */
  motion?: "rise" | "drop" | "side";
  /** Key into the admin's section labels. Lets the admin change the label, ghost word and title. */
  k?: string;
}

/** Section heading: dotted label, big outlined word behind, and a title whose words move into place. */
export function Heading({ label: labelProp, children: childrenProp, ghost: ghostProp, align = "center", motion = "rise", k }: HeadingProps) {
  const { labels } = useSiteContent();
  const stored = k ? labels[k] : undefined;
  const label = stored?.label || labelProp;
  const ghost = stored?.ghost || ghostProp;
  const children = stored?.title ? rich(stored.title) : childrenProp;
  const words = toWords(children);
  return (
    <div className="lp-head" data-align={align} data-motion={motion}>
      {ghost ? (
        <span
          className="lp-ghost stroke-text"
          aria-hidden="true"
          style={{ fontSize: `clamp(3.5rem, ${Math.min(16, 88 / ghost.length)}vw, 13rem)` }}
        >
          {ghost}
        </span>
      ) : null}
      <p className="about-duo-caption">
        <span className="about-duo-pulse" aria-hidden="true" />
        {label}
      </p>
      <h2 className="lp-title" {...reveal("fade-up", { duration: 1, offset: 120 })}>
        {words.map((word, i) => (
          <Fragment key={i}>
            <span className="lp-word">
              <span style={{ "--i": i } as CSSProperties}>
                {word.map((part, j) => (part.accent ? <em key={j}>{part.text}</em> : part.text))}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </h2>
    </div>
  );
}

/* ---------- Technology marquee ---------- */

const TECH = [
  "React",
  "Node.js",
  "TypeScript",
  "Flutter",
  "Kotlin",
  "Swift",
  "Python",
  "PostgreSQL",
  "AWS",
  "Twilio",
  "Docker",
  "Figma",
];

export function TechMarquee() {
  const row = TECH.map((t) => <span key={t}>{t}</span>);
  return (
    <section className="sx-ribbons" aria-label="Technologies we work with">
      {["a", "b"].map((side) => (
        <div key={side} className={`sx-ribbon sx-ribbon-${side}`} aria-hidden={side === "b"}>
          <div className="sx-ribbon-track">
            <div>{row}</div>
            <div aria-hidden="true">{row}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------- Process ---------- */

export function ProcessTimeline() {
  const { landing } = useSiteContent();
  return (
    <section className="lp-section sx-light sx-flow" aria-label="How we work">
      <div className="container">
        <Heading k="homeProcess" label="How we work" ghost="Process" motion="drop">
          {rich(landing.processHeading)}
        </Heading>
        <ol>
          {landing.steps.map((step, i) => (
            <li key={step.title} {...reveal("fade-up", { duration: 700, delay: i * 120 })}>
              <span className="sx-flow-n">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ul>
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <Link className="sx-flow-cta" to="/contact-us">
          {landing.processCtaLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

/* ---------- Work in numbers ---------- */

export function Numbers() {
  const { landing } = useSiteContent();
  if (!landing.numbers.length) return null;
  return (
    <section className="lp-section sx-num" aria-label="Our work in numbers">
      <div className="container">
        <Heading k="homeNumbers" label="Proof" ghost="Numbers" align="center" motion="rise">
          {rich(landing.numbersHeading)}
        </Heading>
        <ul>
          {landing.numbers.map((item, i) => (
            <li key={item.label} {...reveal("fade-up", { duration: 700, delay: i * 90 })}>
              <Link to={item.href}>
                <b>{item.value}</b>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Comparison ---------- */

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d={ok ? "M7.5 12.5l3 3 6-6.5" : "M8.5 8.5l7 7M15.5 8.5l-7 7"} />
    </svg>
  );
}

export function Comparison() {
  const { landing } = useSiteContent();
  return (
    <section className="lp-section sx-light sx-compare" aria-label="Why INDB Tech">
      <div className="container">
        <Heading k="homeWhy" label="Why INDB" ghost="Why us" motion="drop">{rich(landing.comparisonHeading)}</Heading>
        <div className="sx-compare-box" {...reveal("fade-up", { duration: 800 })}>
          <div className="sx-compare-col is-us">
            <h3>
              <img src="/images/logo.png" alt="INDB Tech Solutions" />
            </h3>
            <ul>
              {landing.comparisonUs.map((us) => (
                <li key={us}>
                  <Mark ok />
                  {us}
                </li>
              ))}
            </ul>
          </div>
          <div className="sx-compare-col">
            <h3>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5" />
              </svg>
              Others
            </h3>
            <ul>
              {landing.comparisonThem.map((them) => (
                <li key={them}>
                  <Mark ok={false} />
                  {them}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

export function LandingFaq() {
  const { landing } = useSiteContent();
  const [open, setOpen] = useState(0);
  return (
    <section className="lp-section sx-faq" aria-label="FAQs">
      <div className="container">
        <Heading k="homeFaq" label="FAQs" ghost="FAQ" align="left" motion="drop">
          {rich(landing.faqHeading)}
        </Heading>
        <div className="sx-acc">
          {landing.faqs.map((item, i) => (
            <div key={item.id} className={i === open ? "sx-acc-item is-open" : "sx-acc-item"}>
              <h3>
                <button
                  type="button"
                  id={`${item.id}-q`}
                  aria-expanded={i === open}
                  aria-controls={`${item.id}-a`}
                  onClick={() => setOpen(i === open ? -1 : i)}
                >
                  <span>{item.question}</span>
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div className="sx-acc-panel" id={`${item.id}-a`} role="region" aria-labelledby={`${item.id}-q`}>
                <div>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Engagement models ---------- */

export function EngagementModels() {
  const { landing } = useSiteContent();
  return (
    <section className="lp-section sx-plans" aria-label="Engagement models">
      <div className="container">
        <Heading k="homeModels" label="Work with us" ghost="Models" align="right" motion="side">
          {rich(landing.modelsHeading)}
        </Heading>
        <div className="sx-plans-row">
          {landing.models.map((m, i) => (
            <article
              key={m.title}
              className={"featured" in m && m.featured ? "is-featured" : undefined}
              {...reveal("fade-up", { duration: 700, delay: i * 100 })}
            >
              <small>Best for</small>
              <p className="sx-plan-best">{m.best}</p>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <ul>
                {m.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link to="/contact-us">
                Talk to us <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Industries ---------- */

export function Industries() {
  const { landing } = useSiteContent();
  return (
    <section className="lp-section sx-trades" aria-label="Industries">
      <div className="container">
        <Heading k="homeIndustries" label="Industries" ghost="Industries">
          {rich(landing.industriesHeading)}
        </Heading>
        <ul>
          {landing.industries.map((item, i) => (
            <li key={item.name} {...reveal("fade-up", { duration: 600, delay: (i % 4) * 90 })}>
              <div>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={item.icon} />
                </svg>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Final call to action ---------- */

export function FinalCta() {
  const { landing } = useSiteContent();
  return (
    <section className="sx-finale" aria-label="Get started">
      <div className="container">
        <p>{landing.finaleText}</p>
        <Link
          to="/contact-us"
          className="sx-giant"
          aria-label="INDB tech, contact us"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty("--mx");
            e.currentTarget.style.removeProperty("--my");
          }}
        >
          <span className="sx-giant-dim" aria-hidden="true">
            <img src="/images/logo-indb.png" alt="" width={788} height={278} />
            <b>TECH</b>
          </span>
          <span className="sx-giant-lit" aria-hidden="true">
            <img src="/images/logo-indb.png" alt="" width={788} height={278} />
            <b>TECH</b>
          </span>
        </Link>
      </div>
    </section>
  );
}
