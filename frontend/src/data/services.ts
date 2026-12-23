import type { Service } from "@/types/content";

/** Services. Details pages use the `slug`. */
export const services: Service[] = [
  {
    slug: "mobile-app-development",
    number: "01",
    title: "Mobile App Development",
    text: "We design and build fast, polished Android and iOS apps, native or cross-platform, and take them all the way to the Play Store and App Store. Your customers get an app they enjoy using.",
    columns: [["Android and iOS development", "Cross-platform apps", "App UI and UX design", "Backend and API integration"], ["Push notifications and payments", "Offline support", "Play Store and App Store release", "Updates and maintenance"]],
    image: "/images/services-img-4.jpg",
  },
  {
    slug: "website-development",
    number: "02",
    title: "Website Development",
    text: "We design clean, fast websites that look right on every screen and make it easy for visitors to get in touch. You get a site that represents your business well and is simple to keep up to date.",
    columns: [["Business and corporate websites", "Landing pages", "UI and UX design", "Website redesign"], ["Mobile-friendly layouts", "Speed and performance", "SEO-ready structure", "Maintenance and support"]],
    image: "/images/services-img-3.jpg",
  },
  {
    slug: "crm-solutions",
    number: "03",
    title: "CRM Solutions",
    text: "We design, build and integrate CRM systems that keep leads, customers and sales activity in one place. Your team spends less time on admin and more time closing and supporting customers.",
    columns: [["Lead and pipeline tracking", "Contact and account management", "Sales and support workflows", "Email and call logging"], ["Dashboards and reports", "Automation rules", "Integrations with your tools", "User training and support"]],
    image: "/images/services-img-2.jpg",
  },
  {
    slug: "pms-solutions",
    number: "04",
    title: "Project Management System (PMS)",
    text: "We build project management systems that keep tasks, deadlines and teams in one place. Managers see progress at a glance and everyone knows what to do next.",
    columns: [["Tasks and milestones", "Team roles and permissions", "Time tracking", "File sharing"], ["Dashboards and reports", "Notifications and reminders", "Integrations with your tools", "Training and support"]],
    image: "/images/services-img-2.jpg",
  },
  {
    slug: "digital-marketing",
    number: "05",
    title: "Digital Marketing",
    text: "We help the right people find your business through search, social media and paid campaigns. You see clear reports on what each activity brings in, so your budget goes where it works.",
    columns: [["Search engine optimisation", "Social media marketing", "Google and Meta ads", "Content writing"], ["Email campaigns", "Keyword and audience research", "Analytics and tracking", "Monthly reports"]],
    image: "/images/services-img-4.jpg",
  },
  {
    slug: "saas-software",
    number: "06",
    title: "SaaS Software",
    text: "We design and build subscription software that your customers use online, from the first version to a product that can grow. Accounts, billing and security are planned from the start.",
    columns: [["Product planning and MVP", "Multi-tenant architecture", "User accounts and roles", "Subscription billing"], ["Admin dashboard", "Cloud hosting and scaling", "APIs and integrations", "Maintenance and support"]],
    image: "/images/services-img-3.jpg",
  },
  {
    slug: "ivr-solutions",
    number: "07",
    title: "IVR Solutions",
    text: "We build interactive voice response systems that answer customers around the clock, route calls to the right team and connect to your CRM. Customers get quick answers and your team handles fewer repetitive calls.",
    columns: [["Multi-level call menus", "Call routing and queues", "Voice prompts and recordings", "Missed-call handling"], ["CRM and database integration", "SMS and WhatsApp follow-ups", "Call recording and analytics", "24/7 support"]],
    image: "/images/services-img-1.jpg",
  },
  {
    slug: "customised-dialer",
    number: "08",
    title: "Customised Dialer",
    text: "We build dialer software shaped around how your calling team works, with campaigns, lead lists and reports in one screen. Agents make more calls with less manual work.",
    columns: [["Auto and preview dialing", "Campaign and lead management", "Call recording", "Agent dashboard"], ["CRM integration", "Call dispositions and follow-ups", "Live monitoring and reports", "Setup and support"]],
    image: "/images/services-img-1.jpg",
  },
  {
    "slug": "it-staffing-services",
    "number": "09",
    "title": "IT Staffing Services",
    "text": "Add skilled developers to your project through IT outsourcing, staff augmentation or a dedicated development team. You pick the model, we provide the people and keep delivery on track.",
    "columns": [
      [
        "IT outsourcing",
        "Staff augmentation",
        "Dedicated development teams",
        "Remote developers"
      ],
      [
        "Web and mobile developers",
        "CRM and SaaS developers",
        "Flexible monthly engagement",
        "NDA and code ownership"
      ]
    ],
    "image": "/images/services-img-2.jpg"
  },
];
