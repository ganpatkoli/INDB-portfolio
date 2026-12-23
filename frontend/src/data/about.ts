import type {
  AboutBlock,
  AboutSkill,
  AboutValue,
  VideoFeatureContent,
} from "@/types/content";

/** About page intro: heading, two paragraphs and the two overlapping images. */
export const aboutBlock: AboutBlock = {
  title: "We Are Complete Solution For Every Idea",
  paragraphs: [
    "We are a small, senior team of designers and engineers who take ideas from first sketch to launch. We work closely with founders and product teams, keep the process transparent, and ship interfaces that are clear, fast and a pleasure to use.",
    "From brand identity to a polished product, we handle research, design and development under one roof, so nothing gets lost between teams.",
  ],
  imageBack: "/images/about-img-back.jpg",
  imageTop: "/images/about-img-top.jpg",
  caption: "Who we are",
  badge: {
    target: 12,
    suffix: "+",
    ringText: "Years of craft \u2022 Creative studio \u2022 ",
  },
  signature: { name: "Alex Morgan", role: "Founder & Creative Director" },
  cta: { label: "Meet the team", href: "/team" },
};

/** Numbered skill rows. Each links to the services page. */
export const aboutSkills: AboutSkill[] = [
  {
    number: "01",
    title: "Web Coding",
    text: "Clean, accessible front-end builds in React and modern CSS, structured so your team can extend them without rewrites. Fast pages, tidy code and components that are easy to reuse across projects.",
    href: "/services",
  },
  {
    number: "02",
    title: "UX Design",
    text: "Research-led flows, wireframes and prototypes that remove friction and turn visitors into customers. We test early with real users, so every design decision rests on evidence instead of guesswork.",
    href: "/services",
  },
  {
    number: "03",
    title: "App Development",
    text: "Cross-platform mobile apps built for speed, reliability and a native feel on every device. We take care of architecture, testing and store release so launch day is calm and predictable.",
    href: "/services",
  },
  {
    number: "04",
    title: "iOS Development",
    text: "Native iOS apps written in Swift that follow Apple's guidelines and stay smooth from the first tap. Careful animation, offline support and thorough testing keep the experience polished.",
    href: "/services",
  },
];

/** Value list; the first three titles also appear in the circle graphic. */
export const aboutValues: AboutValue[] = [
  {
    number: "01",
    title: "Cooperation",
    text: "We work as an extension of your team, sharing progress openly and agreeing on priorities early, so decisions stay quick and surprises stay rare. Regular demos keep everyone aligned.",
  },
  {
    number: "02",
    title: "Useful",
    text: "Every screen has a job. We design around real user goals and remove anything that does not help people finish what they came to do, so the product feels simple, calm and easy to trust.",
  },
  {
    number: "03",
    title: "Effective",
    text: "We measure what we ship. Clear goals, fast iterations and honest feedback keep each project focused on results, not decoration, and we adjust the plan as soon as the data tells us something new.",
  },
];

/** Video feature text beside the thumbnail. */
export const aboutFeature: VideoFeatureContent = {
  title: "Highly Experienced People With Us",
  text: "Our designers, developers and strategists bring more than a decade of shared experience across startups, agencies and global brands, and we apply that depth to every brief.",
  buttonLabel: "View Projects",
  buttonHref: "/portfolio",
  backgroundImage: "/images/background-fixed.webp",
  thumbnailImage: "/images/video-thumbnail.jpg",
};
