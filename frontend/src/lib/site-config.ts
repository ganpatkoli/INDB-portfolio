import type { SiteConfig } from "@/types/site";

/**
 * Site-wide settings. Edit this file to rebrand the template:
 * name, logo, navigation, social links and footer links live here.
 */
export const siteConfig: SiteConfig = {
  name: "INDB Tech Solutions",
  tagline: "Technology Solutions",
  description:
    "INDB Tech Solutions is an Indore based software company delivering mobile app development, website development, CRM, PMS, SaaS, SEO and digital marketing, IVR, customised dialer and IT staffing services.",
  url: import.meta.env.VITE_SITE_URL ?? "https://indbtechsolutions.com",
  author: "Sifency",
  email: "indbtechsolutions@gmail.com",
  phone: "+91 75971 70766",
  location: "B1 Rupayatan Apartment, New Palasia, Indore, Madhya Pradesh 452001, India",
  alternateNames: ["INDB", "INDB Tech", "INDB Tech Solutions Indore"],
  locale: "en_US",
  copyright: "© 2026 INDB Tech Solutions, All Rights Reserved.",
  logo: { src: "/images/logo.png", width: 117, height: 32 },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "IT Staffing", href: "/it-staffing" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blogs", href: "/blog" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Linkedin", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
  footerLinks: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Outsource to India", href: "/outsource-development-india" },
    { label: "IT Staffing", href: "/it-staffing" },
    { label: "Contact", href: "/contact-us" },
  ],
};
