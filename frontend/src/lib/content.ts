import { aboutBlock, aboutFeature, aboutSkills, aboutValues } from "@/data/about";
import { articleDetails, defaultArticleDetail } from "@/data/article";
import { awards } from "@/data/awards";
import { bookingContent } from "@/data/booking";
import { comingSoon, type ComingSoonContent } from "@/data/coming-soon";
import { contactInfo, liveChat, serviceOptions, budgetOptions } from "@/data/contact";
import { clients, digitalClients } from "@/data/clients";
import { digitalServices } from "@/data/digital-services";
import {
  aboutParagraphs,
  aboutStatement,
  digitalFeature,
  digitalHero,
  digitalMovingLines,
} from "@/data/home-content";
import { defaultProjectDetail, projectDetails } from "@/data/project-details";
import { defaultServiceDetail, serviceDetails } from "@/data/service-details";
import { faqs } from "@/data/faqs";
import { faqGroups } from "@/data/faq-groups";
import { funFacts } from "@/data/fun-facts";
import { posts } from "@/data/posts";
import { pricingContent } from "@/data/pricing";
import { processSteps } from "@/data/process";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { team } from "@/data/team";
import { defaultTeamProfile, teamProfiles } from "@/data/team-profile";
import { testimonials } from "@/data/testimonials";
import { cmsGet, cmsGetOne, cmsGetSetting } from "@/lib/cms";
import type {
  AboutBlock,
  ArticleDetail,
  ContactInfo,
  LiveChat,
  AboutSkill,
  AboutValue,
  ProjectDetailContent,
  ServiceDetailContent,
  TeamProfile,
  VideoFeatureContent,
  Award,
  BookingContent,
  Client,
  FaqGroup,
  FaqItem,
  FunFact,
  Post,
  PricingContent,
  ProcessStep,
  Project,
  Service,
  ServiceHighlight,
  TeamMember,
  Testimonial,
} from "@/types/content";

/**
 * Content access layer.
 *
 * Every page reads content through these async functions. In the browser they fetch from
 * the Node.js + PostgreSQL CMS API (`/api/cms/...`), falling back to `src/data/` during
 * build-time prerendering or when offline.
 */

export async function getPosts(limit?: number): Promise<Post[]> {
  const rows = await cmsGet<Post[]>("posts", posts);
  return limit ? rows.slice(0, limit) : rows;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return cmsGetOne<Post>(
    `posts/${slug}`,
    posts.find((post) => post.slug === slug),
  );
}

/** Article body for a post: its own entry in PostgreSQL/`articleDetails`, or the default. */
export async function getArticleDetail(slug: string): Promise<ArticleDetail | undefined> {
  const post = await getPostBySlug(slug);
  if (!post) return undefined;
  const fallback = articleDetails[slug] ?? defaultArticleDetail;
  const fromCms = await cmsGetOne<ArticleDetail>(`article_details/${slug}`, undefined);
  if (fromCms) return fromCms;
  const defaultCms = await cmsGetOne<ArticleDetail>("article_details/default", undefined);
  return defaultCms ?? fallback;
}

/** Posts to suggest under an article: same tag first, then the rest, never the post itself. */
export async function getRelatedPosts(slug: string, limit = 3): Promise<Post[]> {
  const all = await getPosts();
  const current = all.find((item) => item.slug === slug);
  const others = all.filter((item) => item.slug !== slug);
  const sameTag = others.filter((item) => item.tag === current?.tag);
  const rest = others.filter((item) => item.tag !== current?.tag);
  return [...sameTag, ...rest].slice(0, limit);
}

export async function getContactInfo(): Promise<ContactInfo> {
  const setting = await cmsGetSetting("contact", {
    contactInfo,
    liveChat,
    serviceOptions,
    budgetOptions,
  });
  return setting.contactInfo;
}

export async function getContactOptions(): Promise<{ services: readonly string[]; budgets: readonly string[] }> {
  const setting = await cmsGetSetting("contact", {
    contactInfo,
    liveChat,
    serviceOptions,
    budgetOptions,
  });
  return {
    services: setting.serviceOptions ?? serviceOptions,
    budgets: setting.budgetOptions ?? budgetOptions,
  };
}

export async function getLiveChat(): Promise<LiveChat> {
  const setting = await cmsGetSetting("contact", {
    contactInfo,
    liveChat,
    serviceOptions,
    budgetOptions,
  });
  return setting.liveChat;
}

export async function getProjects(limit?: number): Promise<Project[]> {
  const rows = await cmsGet<Project[]>("projects", projects);
  return limit ? rows.slice(0, limit) : rows;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return cmsGetOne<Project>(
    `projects/${slug}`,
    projects.find((project) => project.slug === slug),
  );
}

export async function getTeam(limit?: number): Promise<TeamMember[]> {
  const rows = await cmsGet<TeamMember[]>("team", team);
  return limit ? rows.slice(0, limit) : rows;
}

export async function getTeamMemberBySlug(slug: string): Promise<TeamMember | undefined> {
  return cmsGetOne<TeamMember>(
    `team/${slug}`,
    team.find((member) => member.slug === slug),
  );
}

export async function getServices(): Promise<Service[]> {
  return cmsGet<Service[]>("services", services);
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return cmsGetOne<Service>(
    `services/${slug}`,
    services.find((service) => service.slug === slug),
  );
}

export async function getAwards(): Promise<Award[]> {
  return cmsGet<Award[]>("awards", awards);
}

export async function getFunFacts(): Promise<FunFact[]> {
  return cmsGet<FunFact[]>("fun_facts", funFacts);
}

export async function getFaqs(): Promise<FaqItem[]> {
  return cmsGet<FaqItem[]>("faqs", faqs);
}

export async function getFaqGroups(): Promise<FaqGroup[]> {
  return cmsGet<FaqGroup[]>("faq_groups", faqGroups);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return cmsGet<Testimonial[]>("testimonials", testimonials);
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return cmsGet<ProcessStep[]>("process_steps", processSteps);
}

export async function getClients(): Promise<Client[]> {
  return cmsGet<Client[]>("clients", clients);
}

export async function getDigitalClients(): Promise<Client[]> {
  return cmsGet<Client[]>("digital_clients", digitalClients);
}

export async function getDigitalServices(): Promise<ServiceHighlight[]> {
  return cmsGet<ServiceHighlight[]>("digital_services", digitalServices);
}

export async function getAboutContent(): Promise<{
  intro: AboutBlock;
  skills: AboutSkill[];
  values: AboutValue[];
  feature: VideoFeatureContent;
}> {
  const [aboutSetting, skillRows, valueRows] = await Promise.all([
    cmsGetSetting("about", { intro: aboutBlock, feature: aboutFeature }),
    cmsGet<AboutSkill[]>("about_skills", aboutSkills),
    cmsGet<AboutValue[]>("about_values", aboutValues),
  ]);
  return {
    intro: aboutSetting.intro,
    skills: skillRows,
    values: valueRows,
    feature: aboutSetting.feature,
  };
}

/** Service details page content: entry in PostgreSQL/`serviceDetails`, or the default. */
export async function getServiceDetail(
  slug: string,
): Promise<ServiceDetailContent | undefined> {
  const service = await getServiceBySlug(slug);
  if (!service) return undefined;
  const fallback = serviceDetails[slug] ?? defaultServiceDetail;
  const fromCms = await cmsGetOne<ServiceDetailContent>(
    `service_details/${slug}`,
    undefined,
  );
  if (fromCms) return fromCms;
  const defaultCms = await cmsGetOne<ServiceDetailContent>(
    "service_details/default",
    undefined,
  );
  return defaultCms ?? fallback;
}

/** Case study content: entry in PostgreSQL/`projectDetails`, or the default. */
export async function getProjectDetail(
  slug: string,
): Promise<ProjectDetailContent | undefined> {
  const project = await getProjectBySlug(slug);
  if (!project) return undefined;
  const fallback = projectDetails[slug] ?? defaultProjectDetail;
  const fromCms = await cmsGetOne<ProjectDetailContent>(
    `project_details/${slug}`,
    undefined,
  );
  if (fromCms) return fromCms;
  const defaultCms = await cmsGetOne<ProjectDetailContent>(
    "project_details/default",
    undefined,
  );
  return defaultCms ?? fallback;
}

/** Member profile: default contact block with the member's own entry laid over it. */
export async function getTeamProfile(slug: string): Promise<TeamProfile | undefined> {
  const member = await getTeamMemberBySlug(slug);
  if (!member) return undefined;
  const fallback = { ...defaultTeamProfile, ...teamProfiles[slug] };
  const [defaultCms, memberCms] = await Promise.all([
    cmsGetOne<TeamProfile>("team_profiles/default", undefined),
    cmsGetOne<Partial<TeamProfile>>(`team_profiles/${slug}`, undefined),
  ]);
  if (!defaultCms && !memberCms) return fallback;
  return { ...(defaultCms ?? defaultTeamProfile), ...memberCms };
}

/** Plans, comparison table, add-ons and questions for the Pricing page. */
export async function getPricingContent(): Promise<PricingContent> {
  return cmsGetSetting<PricingContent>("pricing", pricingContent);
}

/** Host, call types, weekly availability, steps and questions for the Book a Call page. */
export async function getBookingContent(): Promise<BookingContent> {
  return cmsGetSetting<BookingContent>("booking", bookingContent);
}

/** Hero and section copy for the Digital Agency home page. */
export async function getHomeContent() {
  return cmsGetSetting("home", {
    digitalHero,
    aboutStatement,
    digitalFeature,
    digitalMovingLines,
    aboutParagraphs,
  });
}

/** Countdown, features, and launch-list copy for the Coming Soon page. */
export async function getComingSoonContent(): Promise<ComingSoonContent> {
  return cmsGetSetting<ComingSoonContent>("coming_soon", comingSoon);
}
