import {
  getArticleDetail,
  getFaqGroups,
  getPosts,
  getProjects,
  getServices,
  getTeam,
} from "@/lib/content";
import { offshoreDefaults } from "@/data/landing";
import { absoluteUrl, type PageHeadInput } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import type {
  ArticleDetail,
  FaqGroup,
  Post,
  Project,
  Service,
  TeamMember,
} from "@/types/content";

/**
 * Single source of truth for page titles, descriptions and structured data. The pages use it
 * at runtime, and `scripts/prerender.ts` uses the same functions to write the title, meta tags,
 * sitemap and structured data into the HTML at build time, so the two can never disagree.
 */

export type JsonLdData = Record<string, unknown>;

/** Pages with fixed text. */
export const seo = {
  home: {
    title: "INDB Tech Solutions | Web & Mobile App Development Company in India (Indore)",
    description:
      "INDB Tech Solutions (INDB) is a software company in Indore, India. Web and app development, IT staffing, SaaS, CRM and IVR for clients in India, USA, UK, Australia and UAE.",
    path: "/",
    absoluteTitle: true,
    keywords:
      "INDB, INDB Tech, INDB Tech Solutions, web development company India, mobile app development company India, offshore software development, IT staffing services, staff augmentation, dedicated development team, software company in Indore, IT company in Indore, web development company in Indore, mobile app development Indore, CRM software, IVR solutions, SEO services Indore",
  },
  about: {
    title: "About INDB Tech Solutions | IT Company in Indore",
    description:
      "About INDB Tech Solutions, a software and digital marketing company in Indore: who we are, what we build and how we work from first call to launch.",
    keywords: "about INDB Tech Solutions, INDB Indore, IT company in Indore, software development company Indore",
    path: "/about",
  },
  services: {
    title: "Web, Mobile App, CRM & IVR Development Services from India",
    description:
      "Web and app development, IT staffing and outsourcing, SaaS, CRM, PMS, SEO, IVR and dialer services from INDB Tech Solutions, India, for clients worldwide.",
    keywords:
      "web development company Indore, website development, mobile app development, CRM software development, IVR solutions, SEO services, digital marketing agency Indore, SaaS development, customised dialer, PMS software, IT staffing services, staff augmentation, dedicated development team",
    path: "/services",
  },
  portfolio: {
    title: "Portfolio: Apps and Websites by INDB Tech Solutions",
    description:
      "Projects built by INDB Tech Solutions, Indore: mobile apps, websites, CRM and software, with the goals and the result of each one.",
    path: "/portfolio",
  },
  outsource: {
    title: "Outsource Web & App Development to India | Offshore Software Company",
    description:
      "Hire an Indian software team for web and mobile app development. INDB Tech Solutions works with clients in the USA, UK, Australia, Canada and UAE: NDA, code ownership, weekly demos.",
    path: "/outsource-development-india",
    absoluteTitle: true,
    keywords:
      "outsource web development to India, offshore app development company, hire mobile app developers India, software development outsourcing India, hire dedicated developers India, web development company India for USA, UK, Australia",
  },
  itStaffing: {
    title: "IT Staffing Services: Hire Developers or Apply for Developer Jobs",
    description:
      "Hire developers by outsourcing, staff augmentation or a dedicated team, or apply for developer jobs with your CV at INDB Tech Solutions, Indore.",
    path: "/it-staffing",
    absoluteTitle: true,
    keywords:
      "IT staffing company, hire developers India, staff augmentation, dedicated development team, developer jobs Indore, software developer vacancy Indore",
  },
  team: {
    title: "Our Team",
    description:
      "Meet the designers and developers behind our work, and find out how each of them can help with your next project.",
    path: "/team",
  },
  blog: {
    title: "Blog: Tips on Apps, Websites, CRM and SEO",
    description:
      "Articles from INDB Tech Solutions, Indore, on app and website development, CRM, IVR, SEO and digital marketing for growing businesses.",
    path: "/blog",
  },
  faq: {
    title: "FAQ",
    description:
      "Answers to common questions about our services, process, timelines, pricing and support.",
    path: "/faq",
  },
  contactUs: {
    title: "Contact INDB Tech Solutions, Indore",
    description:
      "Talk to INDB Tech Solutions in Indore about your app, website, CRM, IVR or SEO project. Send a message or call us and we will reply within one business day.",
    path: "/contact-us",
  },
  comingSoon: {
    title: "Coming Soon",
    description: `${siteConfig.name} is getting a new home on the web. Leave your email and we will tell you the day it opens.`,
    path: "/coming-soon",
  },
  notFound: {
    title: "Page not found",
    description: "The page you are looking for could not be found.",
    path: "/404",
    noindex: true,
  },
  routeError: {
    title: "Something went wrong",
    description: "Something went wrong while loading this page.",
    path: "/",
    noindex: true,
  },
} satisfies Record<string, PageHeadInput>;

/** Search wording for each service page: what people actually type into Google. */
const SERVICE_SEO: Record<string, { title: string; keywords: string }> = {
  "mobile-app-development": {
    title: "Mobile App Development Company in India (Android & iOS)",
    keywords: "mobile app development company India, hire mobile app developers India, mobile app development Indore, Android app development, iOS app development, app development company",
  },
  "website-development": {
    title: "Website & Web Development Company in India",
    keywords: "web development company India, hire web developers India, outsource website development, website development Indore, web development company, web design Indore, ecommerce website development",
  },
  "crm-solutions": {
    title: "CRM Software Development & Customisation | India",
    keywords: "CRM software, custom CRM development, CRM for business, CRM solutions Indore",
  },
  "pms-solutions": {
    title: "PMS Software: Project Management System Development",
    keywords: "PMS software, project management system, project management software development Indore",
  },
  "digital-marketing": {
    title: "SEO & Digital Marketing Services | Indore, India",
    keywords: "SEO services Indore, digital marketing agency Indore, social media marketing, SEO company",
  },
  "saas-software": {
    title: "SaaS Product Development Company in India",
    keywords: "SaaS development, SaaS software company, cloud software development Indore",
  },
  "ivr-solutions": {
    title: "IVR Solutions & Cloud Telephony Services in India",
    keywords: "IVR solutions, IVR service provider, cloud telephony, IVR system for business, IVR Indore",
  },
  "it-staffing-services": {
    title: "IT Staffing, Staff Augmentation & Dedicated Teams | India",
    keywords:
      "IT staffing services, IT outsourcing company India, staff augmentation services, dedicated development team, hire dedicated developers, IT staffing company Indore",
  },
  "customised-dialer": {
    title: "Customised Dialer Software: Predictive & Auto Dialer",
    keywords: "dialer software, auto dialer, predictive dialer, call centre dialer, custom dialer solution",
  },
};

/** Pages built from content. */
export function serviceSeo(
  service: Pick<Service, "slug" | "title" | "text">,
): PageHeadInput {
  const words = SERVICE_SEO[service.slug];
  return {
    title: words?.title ?? `${service.title} by INDB Tech Solutions, Indore`,
    description: `${service.title} by INDB Tech Solutions, Indore, India, for clients worldwide. ${service.text}`,
    path: `/services/${service.slug}`,
    ...(words ? { keywords: words.keywords } : {}),
  };
}

export function projectSeo(
  project: Pick<Project, "slug" | "title" | "category" | "image">,
): PageHeadInput {
  return {
    title: project.title,
    description: `${project.title} (${project.category}): a case study with the project goals, our design system and the final interface.`,
    path: `/portfolio/${project.slug}`,
    image: { url: project.image, width: 409, height: 451, alt: project.title },
  };
}

export function memberSeo(
  member: Pick<TeamMember, "slug" | "name" | "role" | "image">,
): PageHeadInput {
  return {
    title: member.name,
    description: `${member.name}, ${member.role} at ${siteConfig.name}. Read about their skills, experience and how to get in touch.`,
    path: `/team/${member.slug}`,
    image: { url: member.image, width: 311, height: 351, alt: member.name },
  };
}

export function postSeo(
  post: Pick<Post, "slug" | "title" | "excerpt" | "image">,
): PageHeadInput {
  return {
    title: post.title,
    // The demo posts share one excerpt, so lead with the title to keep each description unique.
    description: `${post.title}: ${post.excerpt}`,
    path: `/blog/${post.slug}`,
    image: { url: post.image, width: 420, height: 215, alt: post.title },
    type: "article",
  };
}

/** Structured data. */
export function organizationLd(): JsonLdData {
  const orgId = absoluteUrl("/#organization");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        // A business with a real place, so Google can connect "INDB" with Indore.
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: siteConfig.name,
        alternateName: siteConfig.alternateNames,
        url: siteConfig.url,
        logo: absoluteUrl("/icons/icon-512.png"),
        image: absoluteUrl("/images/og-default.jpg"),
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "B1 Rupayatan Apartment, New Palasia",
          addressLocality: "Indore",
          postalCode: "452001",
          addressRegion: "Madhya Pradesh",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Indore" },
          ...["India", "United States", "United Kingdom", "Australia", "Canada", "United Arab Emirates"].map(
            (name) => ({ "@type": "Country", name }),
          ),
        ],
        knowsAbout: [
          "Mobile app development",
          "Website development",
          "CRM software",
          "PMS software",
          "SaaS development",
          "SEO and digital marketing",
          "IVR solutions",
          "Dialer software",
          "IT staffing services",
          "IT outsourcing",
          "Staff augmentation",
          "Dedicated development teams",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: siteConfig.phone,
          email: siteConfig.email,
          areaServed: ["IN", "US", "GB", "AU", "CA", "AE"],
          availableLanguage: ["English", "Hindi"],
        },
        sameAs: siteConfig.socials.map((social) => social.href),
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        // Name and short name shown above the result in Google.
        name: "INDB Tech Solutions",
        alternateName: siteConfig.alternateNames,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** One service page, described as a service offered by the business. */
export function serviceLd(service: Pick<Service, "slug" | "title" | "text">): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.text,
    url: absoluteUrl(`/services/${service.slug}`),
    serviceType: service.title,
    provider: { "@id": absoluteUrl("/#organization") },
    areaServed: ["India", "United States", "United Kingdom", "Australia", "Canada", "United Arab Emirates"].map((name) => ({ "@type": "Country", name })),
  };
}

/** FAQPage data lets search engines show the answers directly. */
export function faqLd(groups: readonly FaqGroup[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    ),
  };
}

export function postLd(
  post: Pick<Post, "slug" | "title" | "excerpt" | "image">,
  detail: Pick<ArticleDetail, "date" | "author">,
): JsonLdData {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.image),
    url,
    mainEntityOfPage: url,
    ...(Number.isNaN(Date.parse(detail.date))
      ? {}
      : { datePublished: new Date(detail.date).toISOString().slice(0, 10) }),
    author: { "@type": "Person", name: detail.author },
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

/** One concrete URL of the site with everything needed to write its HTML head. */
export interface SiteRoute {
  head: PageHeadInput;
  jsonLd: JsonLdData[];
  /** Listed in sitemap.xml. */
  inSitemap: boolean;
}

/**
 * Every page of the site, including one entry per service, project, team member and article.
 * Used at build time for the per-page HTML, sitemap.xml and robots.txt.
 */
export async function getSiteRoutes(): Promise<SiteRoute[]> {
  const [posts, projects, services, team, faqGroups] = await Promise.all([
    getPosts(),
    getProjects(),
    getServices(),
    getTeam(),
    getFaqGroups(),
  ]);
  const fixed = (head: PageHeadInput, extra: JsonLdData[] = []): SiteRoute => ({
    head,
    jsonLd: extra,
    inSitemap: true,
  });

  const postRoutes = await Promise.all(
    posts.map(async (post): Promise<SiteRoute> => {
      const detail = await getArticleDetail(post.slug);
      return {
        head: postSeo(post),
        jsonLd: detail ? [postLd(post, detail)] : [],
        inSitemap: true,
      };
    }),
  );

  return [
    fixed(seo.home),
    fixed(seo.about),
    fixed(seo.services),
    fixed(seo.portfolio),
    fixed(seo.team),
    fixed(seo.faq, [faqLd(faqGroups)]),
    fixed(seo.blog),
    fixed(seo.outsource, [faqLd([{ title: "Outsourcing", items: offshoreDefaults.faqs }])]),
    fixed(seo.itStaffing),
    fixed(seo.contactUs),
    // Reachable and indexable like in the original, but not listed in the sitemap.
    { head: seo.comingSoon, jsonLd: [], inSitemap: false },
    ...services.map((item) => fixed(serviceSeo(item), [serviceLd(item)])),
    ...projects.map((item) => fixed(projectSeo(item))),
    ...team.map((item) => fixed(memberSeo(item))),
    ...postRoutes,
  ];
}
