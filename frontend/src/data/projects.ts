import type { Project } from "@/types/content";

/** Portfolio projects. Edit them in the admin panel (Pages > Portfolio > Projects). */
export const projects: Project[] = [
  {
    slug: "apex-research-trading-signals-app",
    title: "Apex Research",
    category: "Mobile App",
    badge: "5,000+ active users",
    image: "/images/projects/apex-research.svg",
  },
  {
    slug: "optitrade-pro",
    title: "Optitrade Pro",
    category: "Website & Mobile App",
    badge: "Website live, app in progress",
    image: "/images/projects/optitrade-pro.svg",
  },
  {
    slug: "tractor-finance-crm",
    title: "Tractor Finance CRM",
    category: "CRM & Mobile App",
    badge: "12,000+ users, 30 branches",
    image: "/images/projects/tractor-finance-crm.svg",
  },
  {
    slug: "chat-panel-and-pms",
    title: "Chat Panel & PMS",
    category: "Internal Software",
    badge: "Chat and project management",
    image: "/images/projects/chat-panel-pms.svg",
  },
  {
    slug: "esign-portal",
    title: "eSign Portal",
    category: "B2B Platform",
    badge: "Surepass API integration",
    image: "/images/projects/esign-portal.svg",
  },
];
