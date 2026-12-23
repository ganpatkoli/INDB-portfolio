import type { AboutContent, DigitalHeroContent } from "@/types/home";

const heroText =
  "INDB Tech Solutions, an Indore based software company, helps businesses grow with mobile apps, websites, CRM, PMS, SaaS, digital marketing, IVR and dialer solutions.";

export const digitalHero: DigitalHeroContent = {
  words: [
    { text: "Technology" },
    { text: "That", },
    { text: "Powers", },
    { text: "Growth", focus: true },
  ],
  text: heroText,
  buttonLabel: "Explore Services",
  buttonHref: "/services",
};

export const aboutStatement: AboutContent = {
  title: "We Are Complete Solution For Every Idea",
  text: "We are a small, senior team of designers and engineers who take ideas from first sketch to launch. We work closely with founders and product teams, keep the process transparent, and ship interfaces that are clear, fast and a pleasure to use. Our work spans product design, brand identity and full-stack builds for clients around the world.",
  buttonLabel: "View Projects",
  buttonHref: "/portfolio",
  points: [
    "Brand identity & strategy",
    "Web & product design",
    "Motion & digital experiences",
  ],
};

export const digitalFeature = {
  title: "Highly Experienced People With Us",
  text: "Our team brings years of hands-on experience in design, engineering and growth, and a habit of finishing what we start. We stay close to every project from kickoff to launch.",
  buttonLabel: "View Projects",
  buttonHref: "/portfolio",
  backgroundImage: "/images/background-fixed.webp",
  thumbnailImage: "/images/video-thumbnail.jpg",
};

export const digitalMovingLines = [
  "Connecting your brand to the digital world",
  "Elevating your online presence your brand",
];

export const aboutParagraphs = [
  "INDB Tech Solutions began as a two-person studio with a simple belief: good design should be useful before it is beautiful. Over the years we have grown into a team of specialists who still work in small, focused squads. We partner with founders and product teams, learn their market, and turn that knowledge into interfaces people enjoy using.",
  "Today we help startups and established brands launch websites, apps and design systems, always with clear goals, honest communication and attention to detail.",
];
