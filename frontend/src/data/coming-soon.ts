/** Content for the Coming Soon page. Edit this file to change the copy, the date or the progress bar. */

export interface SoonFeature {
  title: string;
  text: string;
}

export interface ComingSoonContent {
  /** ISO 8601 date with a time zone, e.g. "2027-01-15T09:00:00Z". Drives the countdown. */
  launchDate: string;
  /** 0 to 100. Shown as the build progress bar. */
  progress: number;
  /** Short line before the launch date in the top bar. */
  status: string;
  headline: { top: string; bottom: string };
  intro: string;
  /** Words that scroll across the band under the headline. */
  marquee: readonly string[];
  featuresTitle: string;
  features: readonly SoonFeature[];
  notify: {
    title: string;
    text: string;
    label: string;
    placeholder: string;
    button: string;
    success: string;
  };
  contactTitle: string;
  liveMessage: string;
}

export const comingSoon: ComingSoonContent = {
  launchDate: "2027-01-15T09:00:00Z",
  progress: 72,
  status: "Opening",
  headline: { top: "Coming", bottom: "Soon." },
  intro:
    "We are finishing the new INDB Tech Solutions site: the full portfolio, clear service packages and a faster way to book a call. Leave your email and we will write to you once, on launch day.",
  marquee: [
    "Brand identity",
    "Web design",
    "Product design",
    "Motion",
    "Development",
    "Strategy",
  ],
  featuresTitle: "What is inside",
  features: [
    {
      title: "The full portfolio",
      text: "Case studies with the brief, the process and the result for each project.",
    },
    {
      title: "Fixed-scope services",
      text: "Brand, web and product packages with timelines and prices up front.",
    },
    {
      title: "Book a call",
      text: "Pick a time and talk to a designer. No long form to fill in first.",
    },
  ],
  notify: {
    title: "Be first through the door.",
    text: "One email on launch day. Nothing before it, nothing after it.",
    label: "Email address",
    placeholder: "you@company.com",
    button: "Notify me",
    success: "You are on the list. We will email you the day we open.",
  },
  contactTitle: "Say hello",
  liveMessage: "We are live.",
};
