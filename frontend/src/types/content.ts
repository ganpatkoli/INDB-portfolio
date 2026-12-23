export interface Crumb {
  label: string;
  href?: string;
}

export interface CtaContent {
  eyebrow: string;
  heading: string;
  linkLabel: string;
  href: string;
}

export interface Post {
  slug: string;
  title: string;
  tag: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  badge: string;
  image: string;
}

export interface TeamSocial {
  label: string;
  href: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  image: string;
  /** Larger portrait for the details page. Falls back to `image`. */
  detailImage?: string;
  socials: TeamSocial[];
}

export interface Award {
  name: string;
  text: string;
  date: string;
  /** Slug of the related project in `projects`. */
  projectSlug: string;
}

export interface FunFact {
  /** Final number the counter animates to. */
  target: number;
  /** Label split over lines, e.g. ["Project", "Complete"]. */
  lines: string[];
  /** Optional mark shown after the number, e.g. "+" or "%". */
  suffix?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  /** Short label shown above the group's questions. */
  title: string;
  items: FaqItem[];
}

export interface Testimonial {
  quote: string;
  name: string;
  avatar?: string;
  /** For example "Owner, Apex Research". */
  role?: string;
  /** The service the client bought, for example "Mobile App". */
  service?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  text: string;
}

export interface Service {
  slug: string;
  number: string;
  title: string;
  text: string;
  /** Two bullet columns shown under the description. */
  columns: string[][];
  image: string;
}

export interface Client {
  name: string;
  image: string;
  /** Real file size, so the browser reserves the right space before the logo loads. */
  width: number;
  height: number;
}

export interface ServiceHighlight {
  title: string;
  text: string;
  icon: string;
  href: string;
}

export interface AboutBlock {
  title: string;
  paragraphs: string[];
  imageBack: string;
  imageTop: string;
  /** Small line above the title. */
  caption?: string;
  /** Number shown in the rotating ring over the photos, e.g. years of experience. */
  badge?: {
    target: number;
    suffix?: string;
    /** Text that runs around the ring. Keep it to about 30 characters. */
    ringText: string;
  };
  /** Name and role shown under the text. */
  signature?: { name: string; role: string };
  cta?: { label: string; href: string };
}

export interface AboutSkill {
  number: string;
  title: string;
  text: string;
  href: string;
}

export interface AboutValue {
  number: string;
  title: string;
  text: string;
}

export interface VideoFeatureContent {
  title: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
  backgroundImage?: string;
  thumbnailImage?: string;
}

export interface ServiceDetailIntro {
  title: string;
  /** Two bullet columns; the first uses the primary dot colour, the second the secondary. */
  columns: string[][];
  image: string;
}

export interface ServiceDetailSection {
  title: string;
  paragraphs: string[];
  items: string[];
  image: string;
}

export interface ProjectInfo {
  title: string;
  text: string;
}

export type ProjectBlock =
  | { type: "image"; src: string; width: number; height: number }
  | { type: "text"; title: string; paragraphs: string[] }
  | { type: "double"; left: string; right: string };

/** Everything a project details page shows besides the project's own title. */
export interface ProjectDetailContent {
  info: ProjectInfo[];
  blocks: ProjectBlock[];
}

/** Everything a service details page shows besides the service's own title. */
export interface ServiceDetailContent {
  intro: ServiceDetailIntro;
  sections: ServiceDetailSection[];
  /** Outline text that scrolls across the page between the intro and the detail rows. */
  movingLines: string[];
}

export interface TeamProfile {
  bio: string;
  email: string;
  phone: string;
  address: string;
  socials: TeamSocial[];
}

/** Body blocks of a blog article, in display order. */
export type ArticleBlock =
  | { type: "image"; src: string; width: number; height: number; alt: string }
  | { type: "text"; title?: string; paragraphs: string[] }
  | { type: "quote"; author: string; text: string }
  | { type: "double"; left: string; right: string };

export interface ArticleDetail {
  /** Display date, e.g. "January 22, 2023". */
  date: string;
  author: string;
  blocks: ArticleBlock[];
}

export interface ContactInfo {
  heading: string;
  intro: string;
  email: string;
  phone: string;
  address: string;
  socials: { label: string; href: string }[];
}

export interface LiveChat {
  heading: string;
  subheading: string;
  text: string;
  avatar: string;
  buttonLabel: string;
}

/** How a plan is billed. The pricing page switches between the two with a toggle. */
export type BillingMode = "project" | "retainer";

export interface PricingPrice {
  /** Whole number in US dollars, formatted on the page. */
  amount: number;
  /** Short text after the amount, e.g. "per project" or "per month". */
  period: string;
  /** One line under the price. */
  note: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  /** Highlights the plan as the recommended one. Use it on a single plan. */
  featured?: boolean;
  badge?: string;
  prices: Record<BillingMode, PricingPrice>;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface PricingIncludedItem {
  number: string;
  title: string;
  text: string;
}

/** One comparison row. `values` follows the plan order: `true` = included, `false` = not included, text = a limit. */
export interface PricingCompareRow {
  label: string;
  values: (boolean | string)[];
}

export interface PricingCompareGroup {
  title: string;
  rows: PricingCompareRow[];
}

export interface PricingAddon {
  name: string;
  text: string;
  /** Short text such as "from $450". */
  price: string;
}

export interface PricingContent {
  heading: string;
  accent: string;
  intro: string;
  plans: PricingPlan[];
  included: PricingIncludedItem[];
  compare: PricingCompareGroup[];
  custom: {
    eyebrow: string;
    heading: string;
    text: string;
    linkLabel: string;
    href: string;
  };
  addons: PricingAddon[];
  faqs: FaqItem[];
}

export interface BookingCallType {
  id: string;
  label: string;
  /** Length of the call. Also sets the end time of the calendar entry. */
  minutes: number;
  text: string;
}

export interface BookingStep {
  number: string;
  title: string;
  text: string;
}

export interface BookingContent {
  heading: string;
  accent: string;
  intro: string;
  host: { name: string; role: string; image: string; note: string };
  /** Short facts shown under the host, e.g. "Video call on Google Meet". */
  details: string[];
  callTypes: BookingCallType[];
  /** IANA time zone the availability below is written in, e.g. "America/New_York". */
  timezone: string;
  /** Zones offered in the time zone picker, besides the visitor's own. */
  timezones: string[];
  /** How many days ahead people can book. */
  windowDays: number;
  /** Earliest bookable slot, in hours from now. */
  minNoticeHours: number;
  /** Start times ("HH:MM", host time zone) per weekday. 0 = Sunday ... 6 = Saturday. A missing day is closed. */
  availability: Record<number, string[]>;
  steps: BookingStep[];
  faqs: FaqItem[];
}
