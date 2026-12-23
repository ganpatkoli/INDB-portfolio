import type { PricingContent } from "@/types/content";

/** Everything on the Pricing page. Edit prices, plans and questions here. */
export const pricingContent: PricingContent = {
  heading: "Clear pricing for work worth",
  accent: "remembering",
  intro:
    "Pick a fixed-scope project or a monthly retainer. Every plan is priced up front, so you always know what you get and what it costs before we start.",
  plans: [
    {
      id: "starter",
      name: "Starter",
      tagline: "A sharp, focused launch for small teams and new ideas.",
      prices: {
        project: {
          amount: 2900,
          period: "per project",
          note: "Delivered in about 3 weeks",
        },
        retainer: {
          amount: 1400,
          period: "per month",
          note: "One active request at a time",
        },
      },
      features: [
        "Up to 5 custom designed pages",
        "Responsive, accessible build",
        "2 rounds of revisions",
        "Basic on-page SEO setup",
        "Email support",
      ],
      ctaLabel: "Start with Starter",
      ctaHref: "/contact-us",
    },
    {
      id: "studio",
      name: "Studio",
      tagline: "The full design and build process for growing brands.",
      featured: true,
      badge: "Most popular",
      prices: {
        project: {
          amount: 7500,
          period: "per project",
          note: "Delivered in 6 to 8 weeks",
        },
        retainer: {
          amount: 3800,
          period: "per month",
          note: "Two active requests at a time",
        },
      },
      features: [
        "Up to 15 custom designed pages",
        "UX research and clickable prototype",
        "Design system with reusable components",
        "4 rounds of revisions",
        "Performance and accessibility audit",
        "Priority support and weekly calls",
      ],
      ctaLabel: "Choose Studio",
      ctaHref: "/contact-us",
    },
    {
      id: "scale",
      name: "Scale",
      tagline: "A dedicated team for products that need to move fast.",
      prices: {
        project: {
          amount: 15000,
          period: "per project",
          note: "Scoped around your roadmap",
        },
        retainer: {
          amount: 7200,
          period: "per month",
          note: "Dedicated team, unlimited requests",
        },
      },
      features: [
        "Unlimited pages and screens",
        "Full research, strategy and testing",
        "Custom animation and motion design",
        "Unlimited revisions in scope",
        "Dedicated project lead",
        "90 days of post-launch support",
      ],
      ctaLabel: "Talk to us",
      ctaHref: "/contact-us",
    },
  ],
  included: [
    {
      number: "01",
      title: "A dedicated project lead",
      text: "One person owns your project from kickoff to launch, so you never chase answers.",
    },
    {
      number: "02",
      title: "Weekly progress reviews",
      text: "Short calls and shared boards keep decisions quick and everything visible.",
    },
    {
      number: "03",
      title: "You own the source files",
      text: "Design files, code and assets are handed over in full when the project is paid.",
    },
    {
      number: "04",
      title: "Accessible by default",
      text: "Semantic markup, keyboard support and strong contrast are part of every build.",
    },
    {
      number: "05",
      title: "Fast, clean code",
      text: "Lightweight pages that score well on Core Web Vitals and are easy to maintain.",
    },
    {
      number: "06",
      title: "Post-launch support",
      text: "We stay on after launch to fix issues and answer questions, at no extra cost.",
    },
  ],
  compare: [
    {
      title: "Scope",
      rows: [
        { label: "Custom designed pages", values: ["Up to 5", "Up to 15", "Unlimited"] },
        { label: "Revision rounds", values: ["2", "4", "Unlimited"] },
        {
          label: "Typical delivery",
          values: ["3 weeks", "6 to 8 weeks", "Roadmap based"],
        },
      ],
    },
    {
      title: "Design",
      rows: [
        { label: "UX research", values: [false, true, true] },
        { label: "Clickable prototype", values: [false, true, true] },
        { label: "Design system", values: [false, true, true] },
        { label: "Motion and animation", values: [false, "Basic", "Custom"] },
      ],
    },
    {
      title: "Build and support",
      rows: [
        { label: "Responsive, accessible build", values: [true, true, true] },
        { label: "Performance audit", values: [false, true, true] },
        { label: "Dedicated project lead", values: [false, false, true] },
        { label: "Post-launch support", values: ["30 days", "60 days", "90 days"] },
      ],
    },
  ],
  custom: {
    eyebrow: "Something bigger?",
    heading: "Need a plan built around you?",
    text: "Larger products, tight deadlines or a mix of services: tell us what you are building and we will shape a scope and a price that fit.",
    linkLabel: "Get a quote",
    href: "/contact-us",
  },
  addons: [
    {
      name: "Brand identity refresh",
      text: "Logo, colour and type, packaged in a short guideline.",
      price: "from $1,800",
    },
    {
      name: "Motion and micro-interactions",
      text: "Subtle animation that makes the interface feel alive.",
      price: "from $900",
    },
    {
      name: "Copywriting",
      text: "Clear, on-brand text for every page we design.",
      price: "from $600",
    },
    {
      name: "SEO and speed audit",
      text: "A written review with fixes ranked by impact.",
      price: "from $750",
    },
    {
      name: "Extra language",
      text: "Layout and content adapted for one more language.",
      price: "from $500",
    },
  ],
  faqs: [
    {
      id: "price-1",
      question: "How do you decide the price of a project?",
      answer:
        "Prices follow the scope: the number of pages or screens, how much research is needed and whether we also build it. The plans cover the most common cases. If yours sits between two, we will write a custom quote after a short call.",
    },
    {
      id: "price-2",
      question: "What is the difference between a project and a retainer?",
      answer:
        "A project has a fixed scope, a fixed price and an end date. A retainer is a monthly subscription for ongoing design and development work, handled one request after another. You can pause or cancel a retainer at the end of any month.",
    },
    {
      id: "price-3",
      question: "How does payment work?",
      answer:
        "Projects are paid in two parts: half to begin, half on delivery. Retainers are billed monthly in advance. We send a clear invoice each time and accept bank transfer and card payments.",
    },
    {
      id: "price-4",
      question: "Can I change plan later?",
      answer:
        "Yes. You can move up at any point and we will credit what you have already paid toward the new plan. Moving down takes effect from the next billing period or the next project.",
    },
    {
      id: "price-5",
      question: "What if I need more revisions than my plan includes?",
      answer:
        "Extra rounds are billed at a simple hourly rate that we agree before any work starts, so there are no surprises. Most projects finish well inside the included rounds.",
    },
  ],
};
