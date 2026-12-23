/**
 * The admin sidebar, page by page. Each page has sections; each section either edits a slice of
 * one or more settings (`blocks`) or opens a list editor (`list`, a content collection).
 * `fields` names the top-level keys of the setting that belong to the section.
 */
export interface SettingBlock {
  key: string;
  fields: string[];
  title?: string;
}

export interface AdminSection {
  id: string;
  label: string;
  hint: string;
  /** Preview address of the page the section is on. */
  preview?: string;
  blocks?: SettingBlock[];
  list?: string;
}

export interface AdminPage {
  id: string;
  label: string;
  path: string;
  sections: AdminSection[];
}

const lab = (...fields: string[]): SettingBlock => ({ key: "labels", fields, title: "Small label, big word and title" });

export const ADMIN_PAGES: AdminPage[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    sections: [
      { id: "hero", label: "Hero (top)", hint: "Headline, text and buttons at the very top.", blocks: [{ key: "home", fields: ["digitalHero", "digitalMovingLines"] }] },
      { id: "intro", label: "About block", hint: "The 'We are complete solution' block with two photos.", blocks: [{ key: "landing", fields: ["about"] }, { key: "images", fields: ["aboutImageBack", "aboutImageTop"], title: "Photos" }] },
      { id: "services", label: "Services", hint: "Heading and the 8 service cards on the home page.", blocks: [{ key: "landing", fields: ["servicesHeading", "services"] }, lab("homeServices")] },
      { id: "models", label: "Work with us", hint: "The three engagement models.", blocks: [{ key: "landing", fields: ["modelsHeading", "models"] }, lab("homeModels")] },
      { id: "process", label: "How we work", hint: "Process steps and the button under them.", blocks: [{ key: "landing", fields: ["processHeading", "processCtaLabel", "steps"] }, lab("homeProcess")] },
      { id: "industries", label: "Industries", hint: "Industry cards.", blocks: [{ key: "landing", fields: ["industriesHeading", "industries"] }, lab("homeIndustries")] },
      { id: "numbers", label: "Work in numbers", hint: "Proof numbers from your projects, each linking to a page.", blocks: [{ key: "landing", fields: ["numbersHeading", "numbers"] }, lab("homeNumbers")] },
      { id: "clients", label: "Clients we built for", hint: "Your clients with a short project note. Written by you, not as a client quote.", blocks: [{ key: "landing", fields: ["clientsHeading", "clients"] }, lab("homeClients")] },
      { id: "testimonials", label: "Testimonials", hint: "Add real client feedback below. The section shows on the home page as soon as one is published.", blocks: [{ key: "landing", fields: ["testimonialsHeading"] }, lab("homeTestimonials")], list: "testimonials" },
      { id: "why", label: "Why INDB", hint: "Us-versus-others comparison.", blocks: [{ key: "landing", fields: ["comparisonHeading", "comparisonUs", "comparisonThem"] }, lab("homeWhy")] },
      { id: "faq", label: "FAQs", hint: "Questions and answers on the home page.", blocks: [{ key: "landing", fields: ["faqHeading", "faqs"] }, lab("homeFaq")] },
      { id: "finale", label: "Bottom line", hint: "Text above the giant INDB logo.", blocks: [{ key: "landing", fields: ["finaleText"] }] },
    ],
  },
  {
    id: "about",
    label: "About",
    path: "/about",
    sections: [
      { id: "intro", label: "Banner & intro", hint: "Banner title, intro heading, text, button and floating tags.", blocks: [{ key: "about_page", fields: ["heroTitle", "introHeading", "introText", "introButton", "tags"] }, lab("aboutIntro"), { key: "images", fields: ["aboutPageImageBack", "aboutPageImageTop"], title: "Photos" }] },
      { id: "ribbon", label: "Ribbon & facts", hint: "Scrolling service ribbon and the three numbers.", blocks: [{ key: "about_page", fields: ["services", "facts"] }] },
      { id: "purpose", label: "Mission & vision", hint: "The two flip cards.", blocks: [{ key: "about_page", fields: ["purposeHeading", "hoverHint", "purpose"] }, lab("aboutPurpose")] },
      { id: "values", label: "Values", hint: "The four value cards.", blocks: [{ key: "about_page", fields: ["valuesHeading", "values"] }, lab("aboutValues")] },
      { id: "process", label: "Process steps", hint: "The four steps at the bottom.", blocks: [{ key: "about_page", fields: ["processHeading", "steps"] }, lab("aboutProcess")] },
    ],
  },
  {
    id: "services",
    label: "Services",
    path: "/services",
    sections: [
      { id: "text", label: "Page text", hint: "Headings on the services page.", blocks: [lab("servicesPage", "servicesProcess")] },
      { id: "list", label: "Service list", hint: "Add, edit, hide or reorder services (with photos).", list: "services" },
      { id: "details", label: "Service detail pages", hint: "Full page for each service.", list: "service_details" },
    ],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    path: "/portfolio",
    sections: [
      { id: "text", label: "Page text", hint: "Heading on the portfolio page.", blocks: [lab("portfolioPage")] },
      { id: "list", label: "Projects", hint: "Add, edit or hide projects.", list: "projects" },
      { id: "details", label: "Case studies", hint: "Full page for each project.", list: "project_details" },
    ],
  },
  {
    id: "blog",
    label: "Blogs",
    path: "/blog",
    sections: [
      { id: "text", label: "Page text", hint: "Heading on the blog page.", blocks: [lab("blogPage")] },
      { id: "list", label: "Articles", hint: "Write, edit or hide articles.", list: "posts" },
      { id: "details", label: "Full articles", hint: "Article body for each post.", list: "article_details" },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    path: "/contact-us",
    sections: [
      { id: "info", label: "Contact details", hint: "Email, phone, address, socials and the services dropdown.", blocks: [{ key: "contact", fields: ["contactInfo", "serviceOptions"] }, lab("contactIntro")] },
      { id: "faq", label: "FAQ heading", hint: "Heading above the questions.", blocks: [lab("contactFaq")] },
      { id: "faqs", label: "FAQ questions", hint: "Questions shown on the contact page.", list: "faqs" },
    ],
  },
  {
    id: "outsource",
    label: "Outsource page",
    path: "/outsource-development-india",
    sections: [
      { id: "intro", label: "Banner & intro", hint: "Landing page for clients abroad: title, intro, button and the three promises.", blocks: [{ key: "offshore", fields: ["heroTitle", "introLabel", "introHeading", "introText", "primaryButton", "assurances"] }] },
      { id: "build", label: "What we build", hint: "Four service cards with links.", blocks: [{ key: "offshore", fields: ["buildHeading", "build"] }] },
      { id: "why", label: "Why India", hint: "Four reasons to hire from India.", blocks: [{ key: "offshore", fields: ["whyHeading", "why"] }] },
      { id: "steps", label: "How it starts", hint: "Four steps of an engagement.", blocks: [{ key: "offshore", fields: ["stepsHeading", "steps"] }] },
      { id: "faq", label: "FAQs", hint: "Questions from overseas clients (also shown in Google).", blocks: [{ key: "offshore", fields: ["faqHeading", "faqs"] }] },
      { id: "cta", label: "Bottom call to action", hint: "Heading, text and button at the end.", blocks: [{ key: "offshore", fields: ["ctaHeading", "ctaText", "ctaButton"] }] },
    ],
  },
  {
    id: "staffing",
    label: "IT Staffing page",
    path: "/it-staffing",
    sections: [
      { id: "intro", label: "Banner & models", hint: "Title, intro and the three hiring models.", blocks: [{ key: "staffing", fields: ["heroTitle", "introLabel", "introHeading", "introText", "models"] }] },
      { id: "company", label: "Company form text", hint: "Text around the requirement form. Submissions are in Client Inbox > Staffing requirements.", blocks: [{ key: "staffing", fields: ["companyTab", "companyHeading", "companyNote", "companyButton", "companyThanks"] }] },
      { id: "developer", label: "Developer form text", hint: "Text around the CV form. Submissions are in Client Inbox > Job applications.", blocks: [{ key: "staffing", fields: ["developerTab", "developerHeading", "developerNote", "developerButton", "developerThanks"] }] },
    ],
  },
  {
    id: "site",
    label: "Whole site",
    path: "/",
    sections: [
      { id: "brand", label: "Logo, menu & footer", hint: "Company name, logo, navbar links, email, phone, socials.", blocks: [{ key: "general", fields: ["name", "logo", "nav", "email", "phone", "location", "socials", "footerLinks", "description"] }] },
      { id: "cta", label: "Bottom banner", hint: "'Let's build it together' banner on inner pages.", blocks: [{ key: "cta", fields: ["eyebrow", "heading", "linkLabel", "href"] }] },
      { id: "popup", label: "Enquiry popup", hint: "Turn on/off, delay and text.", blocks: [{ key: "popup", fields: ["enabled", "delayMs", "heading", "nameLabel", "emailLabel", "phoneLabel", "messageLabel", "button"] }] },
      { id: "banner", label: "Page banner photo", hint: "Photo behind the title on every inner page.", blocks: [{ key: "images", fields: ["pageBannerImage"] }] },
      { id: "seo", label: "Search (SEO)", hint: "Default site title, description and keywords.", blocks: [{ key: "seo", fields: ["title", "description", "keywords"] }] },
    ],
  },
];
