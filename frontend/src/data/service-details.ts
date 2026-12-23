import type { ServiceDetailContent, ServiceDetailSection } from "@/types/content";

const lorem =
  "We begin by understanding your business, your users and your goals. From there we plan the work, build in short cycles and test every step, so the result fits how you operate and is easy to maintain over time.";

const loremShort =
  "The outcome is a reliable, scalable solution that your team can use with confidence and extend as the business grows.";

const featureImage = "/images/services-details-feature.jpg";
const sectionImages = [
  "/images/services-details-1.jpg",
  "/images/services-details-2.jpg",
  "/images/services-details-3.jpg",
  "/images/services-details-4.jpg",
];

/**
 * Fallback for a service that has no entry in `serviceDetails` below, so a service added to
 * `src/data/services.ts` always gets a working details page.
 */
export const defaultServiceDetail: ServiceDetailContent = {
  intro: {
    title: "Technology services built around your business",
    columns: [
      ["Mobile Apps", "Websites", "CRM", "PMS"],
      ["Marketing", "SaaS", "IVR", "Dialer"],
    ],
    image: featureImage,
  },
  sections: [
    {
      title: "Research",
      paragraphs: [lorem, loremShort],
      items: [
        "Experimental Research",
        "Survey Research",
        "Case Study Research",
        "Observational Research",
      ],
      image: "/images/services-details-1.jpg",
    },
    {
      title: "Analyze",
      paragraphs: [lorem, loremShort],
      items: [
        "Descriptive Analysis",
        "Inferential Analysis",
        "Qualitative Analysis",
        "Comparative Analysis",
      ],
      image: "/images/services-details-2.jpg",
    },
    {
      title: "Visual Design",
      paragraphs: [lorem, loremShort],
      items: ["Context", "Wireframe", "Test", "Prototype"],
      image: "/images/services-details-3.jpg",
    },
    {
      title: "Launch & Analyze",
      paragraphs: [lorem, loremShort],
      items: [
        "Quality Assurance",
        "User Feedback Analysis",
        "Market Share Analysis",
        "Return on Investment (ROI) Analysis",
      ],
      image: "/images/services-details-4.jpg",
    },
  ],
  movingLines: [
    "Research - Analysis - Ideation Visualization - UX Design - Wireframing - UX Analyze - User Experience Development - UI Design -",
    "- Research - Analysis - Ideation Visualization - UX Design - Wireframing - UX Analyze - User Experience Development - UI Design -",
  ],
};

/** One alternating image + text row. `index` picks the demo image. */
function section(
  index: number,
  title: string,
  paragraphs: string[],
  items: [string, string, string, string],
): ServiceDetailSection {
  return {
    title,
    paragraphs,
    items,
    image: sectionImages[index] ?? featureImage,
  };
}

/** Builds the two scrolling lines from a word list, the way the template draws them. */
function movingLines(words: string[]): string[] {
  const line = `${words.join(" - ")} -`;
  return [line, `- ${line}`];
}

/**
 * Details content per service, keyed by the service `slug` in `src/data/services.ts`.
 * Anything missing here falls back to `defaultServiceDetail`.
 */
export const serviceDetails: Record<string, ServiceDetailContent> = {
  "mobile-app-development": {
    intro: {
      title: "Android and iOS apps people actually keep on their phones",
      columns: [["Android", "iOS", "Cross-platform", "UI/UX"], ["APIs", "Payments", "Notifications", "App Store Launch"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Strategy",
        ["We define who the app is for, the one job it must do well and the features for a first release.", "A focused first version reaches users sooner and teaches you what to build next."],
        ["User Goals", "Feature List", "Platform Choice", "Roadmap"],
      ),
      section(
        1,
        "Design",
        ["We design clean screens that follow each platform's conventions and are quick to learn.", "You tap through a clickable prototype before development begins."],
        ["UX Flows", "UI Design", "Prototype", "Design System"],
      ),
      section(
        2,
        "Develop & Test",
        ["We build native or cross-platform, connect your backend and test on real devices.", "Performance, battery use and security are checked throughout."],
        ["Android", "iOS", "API Integration", "Device Testing"],
      ),
      section(
        3,
        "Launch & Grow",
        ["We handle store submissions, releases and the analytics you need to see how the app is used.", "After launch we ship updates and fixes so the app keeps improving."],
        ["Play Store", "App Store", "Analytics", "Updates"],
      ),
    ],
    movingLines: movingLines(["Android", "iOS", "Flutter", "Native", "App Store", "Play Store"]),
  },
  "website-development": {
    intro: {
      title: "Websites that look sharp, load fast and turn visitors into enquiries",
      columns: [["Research", "Wireframes", "UI Design", "Content"], ["Development", "SEO Basics", "Launch", "Support"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Understand",
        ["We learn about your business, your customers and what the website needs to achieve.", "From that we agree the pages, the content and the actions visitors should take."],
        ["Goals", "Audience", "Sitemap", "Content Plan"],
      ),
      section(
        1,
        "Design",
        ["We sketch the layouts first, then turn them into a design that matches your brand.", "You review and request changes before development starts."],
        ["Wireframes", "UI Design", "Brand Style", "Prototype"],
      ),
      section(
        2,
        "Build",
        ["We develop a responsive site that works well on phones, tablets and desktops.", "Pages are built to load quickly and be readable by search engines."],
        ["Responsive", "Performance", "SEO Ready", "Forms"],
      ),
      section(
        3,
        "Launch & Care",
        ["We test, publish and connect analytics so you can see how the site is used.", "After launch we handle updates, fixes and small improvements."],
        ["Testing", "Go Live", "Analytics", "Maintenance"],
      ),
    ],
    movingLines: movingLines(["Web Design", "UI UX", "Landing Pages", "Responsive", "SEO", "Speed"]),
  },
  "crm-solutions": {
    intro: {
      title: "CRM systems shaped around how your team sells and supports customers",
      columns: [["Lead Management", "Sales Pipelines", "Customer Records", "Reports"], ["Automation", "Integrations", "Training", "Support"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Discover",
        ["We map how leads move through your business today and where they get lost or delayed.", "This gives us a clear list of what the CRM must do on day one."],
        ["Process Mapping", "Requirements", "User Roles", "Priorities"],
      ),
      section(
        1,
        "Design & Configure",
        ["We set up pipelines, fields and permissions so the system matches your language and your process.", "Your team sees a working version early and shapes it with us."],
        ["Pipelines", "Custom Fields", "Permissions", "Templates"],
      ),
      section(
        2,
        "Integrate & Automate",
        ["We connect the CRM to email, telephony, billing and your website, and automate follow-ups and reminders.", "Repetitive tasks disappear, and nothing slips through the cracks."],
        ["Email and Calls", "Billing", "Web Forms", "Workflow Automation"],
      ),
      section(
        3,
        "Train & Improve",
        ["We train your team, document the system and watch how it is used in the first weeks.", "Reports show what is working, and we keep improving what is not."],
        ["Team Training", "Documentation", "Dashboards", "Ongoing Support"],
      ),
    ],
    movingLines: movingLines(["Leads", "Pipelines", "Customers", "Automation", "Reports", "Integrations"]),
  },
  "pms-solutions": {
    intro: {
      title: "Every project, task and deadline in one clear system",
      columns: [["Tasks", "Milestones", "Roles", "Time Tracking"], ["Reports", "Alerts", "Integrations", "Support"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Understand",
        ["We learn how your teams plan, assign and follow up on work today.", "That shows us what the system has to make easier."],
        ["Workflows", "Roles", "Approvals", "Reports"],
      ),
      section(
        1,
        "Design",
        ["We map projects, tasks and permissions into simple screens.", "You review them before development starts."],
        ["Project Views", "Task Boards", "Permissions", "Dashboards"],
      ),
      section(
        2,
        "Build",
        ["We develop the system in short cycles and connect it to the tools you use.", "You see working screens every week."],
        ["Development", "Integrations", "Notifications", "Testing"],
      ),
      section(
        3,
        "Roll Out",
        ["We move your data, train the team and support the launch.", "After that we keep improving it from your feedback."],
        ["Data Import", "Training", "Go Live", "Support"],
      ),
    ],
    movingLines: movingLines(["Projects", "Tasks", "Milestones", "Teams", "Reports", "Deadlines"]),
  },
  "digital-marketing": {
    intro: {
      title: "Marketing that brings the right people to your business and shows what works",
      columns: [["SEO", "Social Media", "Paid Ads", "Content"], ["Email", "Analytics", "Reporting", "Strategy"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Research",
        ["We study your market, competitors and the words your customers search for.", "This tells us where to spend effort first."],
        ["Audience", "Keywords", "Competitors", "Goals"],
      ),
      section(
        1,
        "Plan",
        ["We choose the channels, the content and the budget, with a clear calendar.", "You approve the plan before anything is published."],
        ["Channels", "Content Calendar", "Budget", "Targets"],
      ),
      section(
        2,
        "Run Campaigns",
        ["We publish content, improve your site for search and manage paid ads.", "Campaigns are adjusted as results come in."],
        ["SEO", "Social", "Google Ads", "Meta Ads"],
      ),
      section(
        3,
        "Report & Improve",
        ["You get plain reports on traffic, enquiries and cost.", "We drop what does not work and put more into what does."],
        ["Analytics", "Conversions", "Reports", "Optimisation"],
      ),
    ],
    movingLines: movingLines(["SEO", "Social Media", "Google Ads", "Content", "Email", "Analytics"]),
  },
  "saas-software": {
    intro: {
      title: "Subscription software built to launch early and grow steadily",
      columns: [["MVP", "Multi-tenant", "Accounts", "Billing"], ["Cloud", "APIs", "Security", "Support"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Shape the Product",
        ["We define the users, the core features and the first version worth launching.", "A small first release gets real feedback sooner."],
        ["User Needs", "Feature List", "MVP Scope", "Roadmap"],
      ),
      section(
        1,
        "Design",
        ["We design the flows for sign up, daily use and administration.", "You approve them before development starts."],
        ["Onboarding", "Dashboards", "Admin Panel", "Pricing Pages"],
      ),
      section(
        2,
        "Build",
        ["We develop a secure application with accounts, roles and subscription billing.", "Each release is tested before it reaches users."],
        ["Multi-tenant", "Billing", "APIs", "Testing"],
      ),
      section(
        3,
        "Launch & Scale",
        ["We host it in the cloud, monitor it and add capacity as usage grows.", "Updates ship without long downtime."],
        ["Deployment", "Monitoring", "Scaling", "Support"],
      ),
    ],
    movingLines: movingLines(["SaaS", "Subscriptions", "Cloud", "Dashboards", "APIs", "Security"]),
  },
  "ivr-solutions": {
    intro: {
      title: "Voice systems that answer, route and resolve calls without the wait",
      columns: [["Call Menus", "Routing", "Voice Prompts", "Queues"], ["CRM Link", "Analytics", "Recording", "Support"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Map the Calls",
        ["We study why customers call and design menus that get them to the right answer in few steps.", "Simple, short flows reduce hang-ups and repeat calls."],
        ["Call Reasons", "Menu Design", "Scripts", "Languages"],
      ),
      section(
        1,
        "Build the Flow",
        ["We configure call flows, routing rules, working hours and fallbacks, and prepare professional voice prompts.", "Every path is tested before a real customer hears it."],
        ["Call Flows", "Routing Rules", "Voice Prompts", "Fallbacks"],
      ),
      section(
        2,
        "Connect",
        ["We link the system to your CRM and databases so callers are recognised and agents see context.", "Order status or account details can be given automatically."],
        ["CRM Integration", "Database Lookup", "SMS Follow-up", "Ticketing"],
      ),
      section(
        3,
        "Measure & Improve",
        ["Dashboards show call volumes, drop-offs and resolution rates so the system keeps getting better.", "We review the numbers with you and tune the flows regularly."],
        ["Call Analytics", "Recordings", "Reports", "Optimisation"],
      ),
    ],
    movingLines: movingLines(["Call Flows", "Routing", "Voice", "CRM", "Analytics", "24/7"]),
  },
  "customised-dialer": {
    intro: {
      title: "A dialer built around the way your calling team works",
      columns: [["Auto Dialing", "Campaigns", "Lead Lists", "Recording"], ["CRM Link", "Monitoring", "Reports", "Support"]],
      image: featureImage,
    },
    sections: [
      section(
        0,
        "Study the Calls",
        ["We look at your campaigns, lead sources and what agents do on each call.", "This decides the dialing modes and screens you need."],
        ["Campaigns", "Lead Sources", "Call Scripts", "Rules"],
      ),
      section(
        1,
        "Configure",
        ["We set up dialing, dispositions, follow-ups and the agent screen.", "Calling rules and consent requirements are agreed with you before launch."],
        ["Dial Modes", "Dispositions", "Follow-ups", "Agent Screen"],
      ),
      section(
        2,
        "Connect",
        ["We link the dialer to your telephony and CRM so call history stays in one place.", "Recordings are stored against the right lead."],
        ["Telephony", "CRM", "Recording", "SMS"],
      ),
      section(
        3,
        "Monitor & Improve",
        ["Supervisors see live activity and daily reports.", "We tune campaigns using those numbers."],
        ["Live Monitoring", "Reports", "Optimisation", "Support"],
      ),
    ],
    movingLines: movingLines(["Dialer", "Campaigns", "Leads", "Recording", "CRM", "Reports"]),
  },
  "it-staffing-services": {
    "intro": {
      "title": "IT staffing services: outsourcing, staff augmentation and dedicated development teams",
      "columns": [
        [
          "IT Outsourcing",
          "Staff Augmentation",
          "Dedicated Teams",
          "Remote Developers"
        ],
        [
          "Web",
          "Mobile",
          "CRM",
          "SaaS"
        ]
      ],
      "image": "/images/services-details-feature.jpg"
    },
    "sections": [
      {
        "title": "A. IT Outsourcing",
        "paragraphs": [
          "Hand over a complete project or a part of it. We plan, design, build, test and support it, and you follow progress through weekly demos.",
          "This suits businesses that want a finished product without hiring and managing an in-house team."
        ],
        "items": [
          "Fixed scope projects",
          "Project management",
          "Quality testing",
          "Support after launch"
        ],
        "image": "/images/services-details-1.jpg"
      },
      {
        "title": "B. Staff Augmentation",
        "paragraphs": [
          "Add one or more developers to your own team for as long as you need them. They join your stand-ups, use your tools and follow your process.",
          "This suits teams that need extra skills or extra hands to meet a deadline."
        ],
        "items": [
          "Developers on demand",
          "Works in your tools",
          "Scale up or down",
          "Monthly engagement"
        ],
        "image": "/images/services-details-2.jpg"
      },
      {
        "title": "C. Dedicated Development Teams",
        "paragraphs": [
          "Get a team that works only on your product: developers, a tester and a single point of contact, with the size agreed around your roadmap.",
          "This suits long-running products that need continuity and shared product knowledge."
        ],
        "items": [
          "Full product team",
          "Long-term ownership",
          "Roadmap planning",
          "Single point of contact"
        ],
        "image": "/images/services-details-3.jpg"
      },
      {
        "title": "How it starts",
        "paragraphs": [
          "Tell us the skills, team size and duration you need. We suggest the model that fits and share a written proposal.",
          "You agree the people and the terms before work begins, with an NDA on request."
        ],
        "items": [
          "Requirement call",
          "Written proposal",
          "Team selection",
          "Onboarding"
        ],
        "image": "/images/services-details-4.jpg"
      }
    ],
    "movingLines": [
      "IT Outsourcing - Staff Augmentation - Dedicated Teams - Remote Developers - Web - Mobile - CRM - SaaS -",
      "- IT Outsourcing - Staff Augmentation - Dedicated Teams - Remote Developers - Web - Mobile - CRM - SaaS -"
    ]
  },
};
