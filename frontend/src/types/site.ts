export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  author: string;
  email: string;
  /** Optional. Remove it from site-config.ts to hide the "Call Now" line in the footer. */
  phone?: string;
  location: string;
  /** Other names people search for, so search engines connect them to the brand. */
  alternateNames?: string[];
  /** Language and region for Open Graph, for example "en_US". */
  locale: string;
  copyright: string;
  logo: { src: string; width: number; height: number };
  nav: NavItem[];
  /** Optional. Pill button at the bottom of the mobile menu. Remove it from site-config.ts to hide it. */
  menuCta?: { label: string; href: string };
  socials: SocialLink[];
  footerLinks: NavItem[];
}
