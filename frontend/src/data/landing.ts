/**
 * Default text for the landing sections on the home page, the About page and the enquiry popup.
 * The admin panel (Settings, "Home Landing Sections" / "About Page" / "Enquiry Popup") can override
 * any of it; whatever the admin leaves out falls back to the values here.
 *
 * In headings, wrap a word in *stars* to colour it, for example "Pick the model that *fits* you."
 */
export const landingDefaults = {
  about: {
    title: "We Are Complete Solution For Every Idea",
    paragraphs: [
      "INDB Tech Solutions helps businesses move forward. Whether you need an app, a website, a CRM or a calling system, you talk to one partner who understands the whole picture.",
      "We plan, build and support the software your business runs on, with clear goals, honest updates and attention to detail.",
    ],
    points: [
      "Mobile Apps, Websites & SaaS",
      "CRM, PMS & Customised Dialer",
      "IVR, Marketing & IT Staffing",
    ],
    badgeNumber: 9,
    badgeLabel: "Services",
    ctaLabel: "View Services",
    ctaHref: "/services",
  },
  servicesHeading: "Nine services. One team that *ships*.",
  services: [
  { slug: "mobile-app-development", title: "Mobile Apps", text: "Fast, polished Android and iOS apps from idea to store launch.", art: 3 },
  { slug: "website-development", title: "Website Development", text: "Clean, fast websites that look right on every screen and turn visitors into enquiries.", art: 6 },
  { slug: "crm-solutions", title: "CRM", text: "One place for leads, customers and pipelines, shaped around how your team sells.", art: 1 },
  { slug: "pms-solutions", title: "PMS", text: "Project management system that keeps tasks, deadlines and teams on track.", art: 5 },
  { slug: "digital-marketing", title: "Digital Marketing", text: "SEO, social media and ad campaigns that bring the right people to your business.", art: 7 },
  { slug: "saas-software", title: "SaaS Software", text: "Subscription software your customers use online, built to launch early and scale.", art: 2 },
  { slug: "ivr-solutions", title: "IVR Solutions", text: "Smart voice menus and call flows that answer customers around the clock.", art: 4 },
  { slug: "customised-dialer", title: "Customised Dialer", text: "A dialer shaped around your calling team, with campaigns, recording and reports.", art: 0 },
    { slug: "it-staffing-services", title: "IT Staffing Services", text: "IT outsourcing, staff augmentation and dedicated development teams, as your project needs.", art: 8 },
],
  modelsHeading: "Pick the model that *fits* you.",
  models: [
  {
    title: "Project delivery",
    best: "A new app, website or software",
    text: "Hand us the brief. We plan, build and launch with a fixed scope and clear milestones.",
    points: ["Defined scope", "Weekly demos", "Launch support"],
  },
  {
    title: "Dedicated team",
    best: "A product that keeps growing",
    text: "A long-term squad that works as an extension of your company and owns the product.",
    points: ["Product ownership", "Roadmap planning", "Ongoing improvement"],
    featured: true,
  },
  {
    title: "Support & growth",
    best: "Something that is already live",
    text: "We maintain, improve and market what you have, so it keeps earning its place.",
    points: ["Maintenance", "Improvements", "Marketing support"],
  },
],
  processHeading: "From first call to *go-live*.",
  processCtaLabel: "Start with a call",
  steps: [
  {
    title: "Discover",
    text: "We learn your goals, team and constraints before proposing anything.",
    points: ["Discovery call", "Requirement notes"],
  },
  {
    title: "Plan",
    text: "A clear scope, timeline and team, agreed up front.",
    points: ["Scope and estimate", "Milestones"],
  },
  {
    title: "Build",
    text: "Short cycles with regular demos, so you see progress every week.",
    points: ["Weekly demos", "Testing as we go"],
  },
  {
    title: "Launch & support",
    text: "We ship, monitor and keep improving after go-live.",
    points: ["Go-live and handover", "Ongoing support"],
  },
],
  industriesHeading: "Built for the way *your* industry works.",
  industries: [
  {
    name: "Healthcare",
    text: "Appointment apps, patient calls and reminders.",
    icon: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10zM9.5 11.5h5M12 9v5",
  },
  {
    name: "Finance & Banking",
    text: "Secure CRM, customer IVR and follow-up calling.",
    icon: "M3 9l9-5 9 5M5 10v7M10 10v7M14 10v7M19 10v7M3 20h18",
  },
  {
    name: "Retail & E-commerce",
    text: "Online stores, shopping apps and marketing.",
    icon: "M5 8h14l-1 12H6zM9 9V6a3 3 0 0 1 6 0v3",
  },
  {
    name: "Logistics",
    text: "Order tracking, team apps and delivery updates.",
    icon: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    name: "Education",
    text: "Admission CRM, learning apps and enquiry calls.",
    icon: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6",
  },
  {
    name: "Real Estate",
    text: "Lead management, dialer and property websites.",
    icon: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6",
  },
  {
    name: "Telecom",
    text: "IVR flows, custom dialers and support tools.",
    icon: "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14",
  },
  {
    name: "Manufacturing",
    text: "PMS for projects, dashboards and SaaS tools.",
    icon: "M3 20V10l6 4v-4l6 4V5h5v15zM7 17h2M13 17h2",
  },
],
  numbersHeading: "Our work in *numbers*.",
  numbers: [
    { value: "5,000+", label: "Users on the trading signals app we built for Apex Research", href: "/portfolio/apex-research-trading-signals-app" },
    { value: "12,000+", label: "Users on the CRM and field app we built for Kubota Tractor", href: "/portfolio/tractor-finance-crm" },
    { value: "30", label: "Branches working from one CRM", href: "/portfolio/tractor-finance-crm" },
    { value: "9", label: "Services under one roof, from apps to IT staffing", href: "/services" },
  ],
  clientsHeading: "Clients we have *built for*.",
  clients: [
    { name: "Apex Research", role: "Owner: Sumit Waghmare · Mobile App", text: "We built the mobile app that delivers trading signals to Apex Research users. More than 5,000 people use it." },
    { name: "Optitrade Pro Services", role: "Owner: Adithya Manoj Rathi · Website & Mobile App", text: "We built the Optitrade Pro website and are now building its trading signals mobile app." },
    { name: "Kubota Tractor", role: "Owner: Aabhasaheb · CRM & Mobile App", text: "We built a CRM that connects about 30 branches and around 12,000 users, plus a mobile app for the service engineers." },
  ],
  testimonialsHeading: "What clients *say*.",
  comparisonHeading: "What sets INDB Tech apart from other vendors",
  comparisonUs: [
    "One team for software, apps, marketing and calling",
    "Weekly demos and a clear point of contact",
    "Scalable architecture and documented code",
    "Support and improvements after launch"
  ],
  comparisonThem: [
    "Separate vendors for each need",
    "Updates when something goes wrong",
    "Quick fixes that are hard to extend",
    "Hand-over and goodbye"
  ],
  faqHeading: "Questions, *answered*.",
  faqs: [
  {
    id: "lp-faq-1",
    question: "How long does a project take?",
    answer:
      "It depends on the scope. After we understand your requirements we agree a plan with clear milestones, and you see progress at regular demos.",
  },
  {
    id: "lp-faq-2",
    question: "Do you build for both Android and iOS?",
    answer:
      "Yes. We build native or cross-platform apps for Android and iOS and take them all the way to Play Store and App Store release.",
  },
  {
    id: "lp-faq-3",
    question: "Can a CRM or IVR connect to our existing systems?",
    answer:
      "Usually, yes. We integrate with the tools you already use, including telephony, email, billing and internal software, through their APIs.",
  },
  {
    id: "lp-faq-4",
    question: "Can you customise a dialer or PMS for our process?",
    answer:
      "Yes. We study how your team works first, then shape the screens, rules and reports around that process.",
  },
  {
    id: "lp-faq-5",
    question: "Do you offer support after launch?",
    answer:
      "Yes. We offer maintenance and improvement plans so your software stays secure, fast and aligned with how the business grows.",
  },
],
  finaleText: "Ready to turn your idea into working technology?",
};

export const aboutPageDefaults = {
  heroTitle: "About Us",
  introLabel: "Who we are",
  introHeading: "People and software that *power growth*",
  introText:
    "INDB Tech Solutions brings software, apps, marketing and calling systems under one roof. You work with one team that understands the whole picture, not five vendors that each see a part of it.",
  introButton: "Explore our services",
  tags: ["Apps & Websites", "CRM & PMS", "IVR & Dialer"],
  facts: [
    { value: "9", label: "Services under one roof" },
    { value: "4", label: "Clear steps, start to launch" },
    { value: "1", label: "Team that owns the result" },
  ],
  services: [
    "Mobile Apps",
    "Website Development",
    "CRM",
    "PMS",
    "Digital Marketing",
    "SaaS Software",
    "IVR Solutions",
    "Customised Dialer",
    "IT Staffing Services",
  ],
  hoverHint: "Hover to read",
  purposeHeading: "What drives *our work*",
  purpose: [
    {
      label: "Our mission",
      title: "Make technology work for your business",
      text: "Give growing businesses the people and the software they need, without the confusion that usually comes with it.",
    },
    {
      label: "Our vision",
      title: "A technology partner you keep",
      text: "Be the team businesses return to when they are ready for their next step, because the last one worked.",
    },
  ],
  valuesHeading: "Values you can *feel*",
  values: [
    { title: "Clarity", text: "Plain language, a clear scope and honest updates at every stage." },
    { title: "Ownership", text: "We treat your problem as ours and follow it through to a working result." },
    { title: "Quality", text: "Tested, documented work that your team can rely on and build further." },
    { title: "Support", text: "Launch is not the end. We stay to fix, improve and grow what we built." },
  ],
  processHeading: "From first call to *go-live*",
  steps: [
    { number: "01", title: "Understand", text: "We start by learning your goals, team and constraints through short discovery calls and workshops." },
    { number: "02", title: "Plan", text: "We agree the scope, timeline and team, with a clear plan and milestones." },
    { number: "03", title: "Build", text: "We deliver in short cycles with regular demos and testing at every step." },
    { number: "04", title: "Launch & Support", text: "We go live, monitor the result and keep improving with ongoing support." },
  ],
};

export const popupDefaults = {
  enabled: true,
  delayMs: 1500,
  heading: "Tell us what you *need*",
  nameLabel: "Name",
  emailLabel: "Email",
  phoneLabel: "Mobile number",
  messageLabel: "Your query",
  button: "Send enquiry",
};

/** Small label, big ghost word and (optionally) the title of every section heading, by key. */
export const sectionLabelDefaults: Record<string, { label: string; ghost: string; title: string }> = {
  homeProcess: { label: "How we work", ghost: "Process", title: "" },
  homeWhy: { label: "Why INDB", ghost: "Why us", title: "" },
  homeFaq: { label: "FAQs", ghost: "FAQ", title: "" },
  homeModels: { label: "Work with us", ghost: "Models", title: "" },
  homeIndustries: { label: "Industries", ghost: "Industries", title: "" },
  homeServices: { label: "What we do", ghost: "Services", title: "" },
  homeNumbers: { label: "Proof", ghost: "Numbers", title: "" },
  homeClients: { label: "Our clients", ghost: "Clients", title: "" },
  homeTestimonials: { label: "Testimonials", ghost: "Clients", title: "" },
  aboutIntro: { label: "Who we are", ghost: "About", title: "" },
  aboutPurpose: { label: "Why we exist", ghost: "Purpose", title: "" },
  aboutValues: { label: "What we stand for", ghost: "Values", title: "" },
  aboutProcess: { label: "How we work", ghost: "Process", title: "" },
  servicesPage: { label: "What we do", ghost: "Services", title: "Nine services. *One team.*" },
  servicesProcess: { label: "How we work", ghost: "Process", title: "From first call to *go-live*" },
  portfolioPage: { label: "Our work", ghost: "Work", title: "Things we have *built*" },
  blogPage: { label: "Latest articles", ghost: "Journal", title: "Ideas, tips and *updates*" },
  contactIntro: { label: "Get in touch", ghost: "Hello", title: "" },
  contactFaq: { label: "Good to know", ghost: "FAQ", title: "Frequently asked questions" },
};

/** Photos that sit in the page design. Pick a new one from the media library to replace it. */
export const imageDefaults = {
  pageBannerImage: "/images/bredcrumb-bg.jpg",
  aboutImageBack: "/images/about-img-back.jpg",
  aboutImageTop: "/images/about-img-top.jpg",
  aboutPageImageBack: "/images/about-img-back.jpg",
  aboutPageImageTop: "/images/about-img-top.jpg",
};

/** Landing page for overseas clients who want to outsource web and app development to India. */
export const offshoreDefaults = {
  heroTitle: "Outsource Development to India",
  introLabel: "For clients in the USA, UK, Australia, Canada and the UAE",
  introHeading: "Web and app development from India, *run like your own team*",
  introText:
    "INDB Tech Solutions is a software company in Indore, India. We build websites, mobile apps, SaaS products, CRM, IVR and dialer software for businesses abroad, with clear scope, weekly demos and a single point of contact who works in your time zone overlap.",
  primaryButton: "Discuss your project",
  assurances: [
    { title: "You own the code", text: "Source code, designs and accounts are yours from day one." },
    { title: "NDA on request", text: "We sign an NDA before you share your idea." },
    { title: "Weekly demos", text: "You see working software every week, not a report." },
  ],
  buildHeading: "What overseas clients *hire us for*",
  build: [
    { title: "Website development", text: "Fast business websites, web apps and ecommerce stores.", href: "/services/website-development" },
    { title: "Mobile app development", text: "Android and iOS apps, from first screen to store release.", href: "/services/mobile-app-development" },
    { title: "SaaS and CRM software", text: "Subscription products, CRM and project management systems.", href: "/services/saas-software" },
    { title: "IVR and dialer software", text: "Call flows, auto dialers and reporting for sales and support teams.", href: "/services/ivr-solutions" },
    { title: "IT staffing services", text: "Outsourcing, staff augmentation and dedicated development teams.", href: "/services/it-staffing-services" },
  ],
  whyHeading: "Why teams abroad *choose India*",
  why: [
    { title: "Cost that makes sense", text: "Experienced engineers at a cost that lets you build more with the same budget." },
    { title: "Overlapping hours", text: "We schedule calls in your morning or evening so decisions do not wait a day." },
    { title: "Clear communication", text: "Written updates, a shared task board and one person who owns the answer." },
    { title: "Long-term support", text: "We stay after launch to maintain, fix and keep improving the product." },
  ],
  stepsHeading: "How an engagement *starts*",
  steps: [
    { title: "Free discovery call", text: "Tell us the goal. We ask questions and share honest advice, even if it is a smaller project." },
    { title: "Written proposal", text: "Scope, milestones, team and price in writing, so there are no surprises." },
    { title: "Kick-off and build", text: "Short sprints with a demo at the end of each week and your feedback built in." },
    { title: "Launch and support", text: "Go-live, handover and ongoing support on a plan that suits you." },
  ],
  faqHeading: "Questions from *overseas clients*",
  faqs: [
    { id: "of-1", question: "Can I outsource web and app development to an Indian company safely?", answer: "Yes, with the right process. We work under a written agreement, sign an NDA on request, give you access to the code repository from the first week and hand over all source code and accounts." },
    { id: "of-2", question: "How do we work across time zones?", answer: "We agree a daily overlap window that fits your working hours, and run weekly demo calls. Everything else is written down in a shared task board, so nothing depends on being online at the same time." },
    { id: "of-3", question: "Who owns the code and the design?", answer: "You do. All source code, designs and third-party accounts are transferred to you on payment, and the agreement says so." },
    { id: "of-4", question: "How is the project priced?", answer: "Fixed price for a clearly defined scope, or a monthly price for a dedicated team. We send a written proposal after the discovery call." },
    { id: "of-5", question: "Do you offer support after launch?", answer: "Yes. We offer maintenance and improvement plans so the product stays secure, fast and up to date." },
  ],
  ctaHeading: "Tell us about your project",
  ctaText: "Share a few lines about what you want to build. We will reply within one business day.",
  ctaButton: "Talk to our team",
};

/** The IT Staffing page: hiring companies and developers looking for work. */
export const staffingDefaults = {
  heroTitle: "IT Staffing Services",
  introLabel: "Hire talent or join us",
  introHeading: "Skilled developers, *when you need them*",
  introText:
    "Companies can hire developers through outsourcing, staff augmentation or a dedicated team. Developers looking for work can send us their profile and CV.",
  models: [
    { title: "IT Outsourcing", text: "Hand over a project or a part of it. We plan, build, test and support it." },
    { title: "Staff Augmentation", text: "Add developers to your own team. They work in your tools and follow your process." },
    { title: "Dedicated Development Team", text: "A team that works only on your product, with a single point of contact." },
  ],
  companyTab: "I need developers",
  developerTab: "I am a developer",
  companyHeading: "Tell us your requirement",
  companyNote: "Share the skills and team size. We reply within one business day.",
  companyButton: "Send requirement",
  companyThanks: "Thank you. We have your requirement and will contact you soon.",
  developerHeading: "Send us your profile",
  developerNote: "Upload your CV as PDF, DOC or DOCX, up to 5 MB. We contact you when a matching role opens.",
  developerButton: "Submit application",
  developerThanks: "Thank you. We have your profile and CV and will contact you if a role matches.",
};
