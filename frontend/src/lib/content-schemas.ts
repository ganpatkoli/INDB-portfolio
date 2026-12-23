export type CollectionGroupId = "core" | "homes" | "trust";

export interface CollectionMeta {
  id: string;
  group: CollectionGroupId;
  label: string;
  whereUsed: string;
  previewPath: string;
  slugRequired?: boolean;
  slugHint: string;
}

export const COLLECTION_GROUPS: ReadonlyArray<{ id: CollectionGroupId; label: string }> =
  [
    { id: "core", label: "Core Pages & Details" },
    { id: "homes", label: "Home Page Sections" },
    { id: "trust", label: "About, Trust & FAQs" },
  ];

export const COLLECTION_META: Record<string, CollectionMeta> = {
  services: {
    id: "services",
    group: "core",
    label: "Services List",
    whereUsed: "Main Services page (/services) and service overview cards.",
    previewPath: "/services",
    slugRequired: true,
    slugHint: "Matches the URL /services/<slug> (e.g. ux-design).",
  },
  service_details: {
    id: "service_details",
    group: "core",
    label: "Service Detail Pages",
    whereUsed: "Full detail page content opened when a visitor clicks a service.",
    previewPath: "/services/mobile-app-development",
    slugRequired: true,
    slugHint: "Must match a service slug (or use 'default' as fallback).",
  },
  projects: {
    id: "projects",
    group: "core",
    label: "Portfolio Projects",
    whereUsed: "Portfolio grid (/portfolio) and recent work sections on Home.",
    previewPath: "/portfolio",
    slugRequired: true,
    slugHint: "Matches the URL /portfolio/<slug> (e.g. crypto-exchange-app).",
  },
  project_details: {
    id: "project_details",
    group: "core",
    label: "Project Case Studies",
    whereUsed: "Case study body blocks and client metadata on /portfolio/:slug.",
    previewPath: "/portfolio/apex-research-trading-signals-app",
    slugRequired: true,
    slugHint: "Must match a project slug (or use 'default' as fallback).",
  },
  team: {
    id: "team",
    group: "core",
    label: "Team Members",
    whereUsed: "Team page (/team) and team sliders/grids on Home & About.",
    previewPath: "/team",
    slugRequired: true,
    slugHint: "Matches the URL /team/<slug> (e.g. albert-wick).",
  },
  team_profiles: {
    id: "team_profiles",
    group: "core",
    label: "Team Member Profiles",
    whereUsed: "Bio, contact info, and social links on /team/:slug.",
    previewPath: "/team/albert-wick",
    slugRequired: true,
    slugHint: "Must match a team member slug (or use 'default' as fallback).",
  },
  posts: {
    id: "posts",
    group: "core",
    label: "Blog Articles",
    whereUsed: "Blog listing (/blog) and recent articles on the Home page (/).",
    previewPath: "/blog",
    slugRequired: true,
    slugHint: "Matches the URL /blog/<slug>.",
  },
  article_details: {
    id: "article_details",
    group: "core",
    label: "Blog Article Content",
    whereUsed: "Full article date, author, and body blocks on /blog/:slug.",
    previewPath: "/blog",
    slugRequired: true,
    slugHint: "Must match a blog post slug (or use 'default' as fallback).",
  },
  digital_services: {
    id: "digital_services",
    group: "homes",
    label: "Digital Agency Highlights",
    whereUsed: "Service cards on the main Digital Agency Home page (/).",
    previewPath: "/",
    slugHint: "Optional unique identifier (e.g. digital-services-1).",
  },
  digital_clients: {
    id: "digital_clients",
    group: "homes",
    label: "Digital Agency Client Logos",
    whereUsed: "Trusted-by logo slider on the main Home page (/).",
    previewPath: "/",
    slugHint: "Optional unique identifier (e.g. digital-clients-1).",
  },
  clients: {
    id: "clients",
    group: "homes",
    label: "About Page Client Logos",
    whereUsed: "Client logo section on the About page (/about).",
    previewPath: "/about",
    slugHint: "Optional unique identifier (e.g. clients-1).",
  },
  awards: {
    id: "awards",
    group: "trust",
    label: "Awards & Recognition",
    whereUsed: "Awards list on Home (/) and About (/about).",
    previewPath: "/about",
    slugHint:
      "Optional unique identifier; set Project Slug inside fields to link a case study.",
  },
  fun_facts: {
    id: "fun_facts",
    group: "trust",
    label: "Stats & Counters",
    whereUsed: "Animated number counters on Home (/) and About (/about).",
    previewPath: "/",
    slugHint: "Optional unique identifier (e.g. fun-facts-1).",
  },
  process_steps: {
    id: "process_steps",
    group: "trust",
    label: "Work Process Steps",
    whereUsed: "4-step process workflow shown on the Services page (/services).",
    previewPath: "/services",
    slugHint: "Optional unique identifier (e.g. process-steps-1).",
  },
  testimonials: {
    id: "testimonials",
    group: "trust",
    label: "Client Testimonials",
    whereUsed: "Moving testimonials wall on the Home page. Hidden until at least one is published.",
    previewPath: "/",
    slugHint: "Optional unique identifier (e.g. testimonials-1).",
  },
  about_skills: {
    id: "about_skills",
    group: "trust",
    label: "About Capabilities",
    whereUsed: "Numbered capability rows on About (/about) and Team Profile pages.",
    previewPath: "/about",
    slugHint: "Optional unique identifier.",
  },
  about_values: {
    id: "about_values",
    group: "trust",
    label: "Company Values",
    whereUsed: "Cooperation, Useful, Effective values section on About (/about).",
    previewPath: "/about",
    slugHint: "Optional unique identifier.",
  },
  faqs: {
    id: "faqs",
    group: "trust",
    label: "Contact Page FAQs",
    whereUsed: "Frequently Asked Questions accordion on Contact Us (/contact-us).",
    previewPath: "/contact-us",
    slugHint: "Optional unique identifier (e.g. faq-1).",
  },
  faq_groups: {
    id: "faq_groups",
    group: "trust",
    label: "FAQ Page Categories",
    whereUsed: "Categorized FAQ sections on the dedicated FAQ page (/faq).",
    previewPath: "/faq",
    slugHint: "Optional unique identifier (e.g. faq-groups-1).",
  },
};

export const SETTING_META: Record<
  string,
  { label: string; description: string; previewPath: string }
> = {
  general: {
    label: "Brand, Header & Footer",
    description: "Company name, logo, email, phone, navigation menus, and social links.",
    previewPath: "/",
  },
  seo: {
    label: "Default SEO",
    description: "Fallback site title, meta description, and search keywords.",
    previewPath: "/",
  },
  home: {
    label: "Digital Agency Home Copy",
    description:
      "Hero headline, about statement, video feature, and moving marquee lines for /.",
    previewPath: "/",
  },
  about: {
    label: "About Intro & Video",
    description:
      "Intro copy, founder signature, experience badge, and video feature block.",
    previewPath: "/about",
  },
  landing: {
    label: "Home Landing Sections",
    description:
      "Home page text below the hero: about block, services, work models, process, industries, testimonials, comparison and FAQs. Put *stars* around a word to colour it.",
    previewPath: "/",
  },
  about_page: {
    label: "About Page",
    description:
      "Every heading, paragraph, fact, mission, value and step on the About page.",
    previewPath: "/about",
  },
  popup: {
    label: "Enquiry Popup",
    description: "Turn the popup on or off, set its delay and edit its heading and labels.",
    previewPath: "/",
  },
  staffing: {
    label: "IT Staffing Page",
    description: "Text on the IT Staffing page and around its two forms.",
    previewPath: "/it-staffing",
  },
  labels: {
    label: "Section Labels",
    description: "Small label, big ghost word and title of every section heading.",
    previewPath: "/",
  },
  images: {
    label: "Page Images",
    description: "Photos used in the page design.",
    previewPath: "/",
  },
  booking: {
    label: "Book a Call Schedule",
    description:
      "Host info, call types, timezone, weekly availability slots, and booking FAQs.",
    previewPath: "/contact-us",
  },
  contact: {
    label: "Contact Info & Form Options",
    description:
      "Contact heading, office address, live chat banner, and dropdown options.",
    previewPath: "/contact-us",
  },
  cta: {
    label: "Bottom CTA Banner",
    description:
      "Banner at the bottom of inner pages. Put *stars* around words to colour them.",
    previewPath: "/services",
  },
  coming_soon: {
    label: "Coming Soon Page",
    description: "Launch countdown date, progress percentage, and waitlist form copy.",
    previewPath: "/coming-soon",
  },
};

export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type FieldDef =
  | {
      key: string;
      label: string;
      type: "text" | "textarea" | "number" | "boolean" | "image";
      placeholder?: string;
    }
  | { key: string; label: string; type: "string-list"; itemPlaceholder?: string }
  | { key: string; label: string; type: "columns"; columnCount?: number }
  | { key: string; label: string; type: "object"; fields: FieldDef[] }
  | { key: string; label: string; type: "array"; itemLabel: string; fields: FieldDef[] }
  | {
      key: string;
      label: string;
      type: "union";
      itemLabel: string;
      variants: Record<string, { label: string; fields: FieldDef[] }>;
    };

const socialFields: FieldDef[] = [
  { key: "label", label: "Platform", type: "text", placeholder: "Linkedin" },
  {
    key: "href",
    label: "Profile URL",
    type: "text",
    placeholder: "https://linkedin.com",
  },
];

const faqItemFields: FieldDef[] = [
  { key: "id", label: "ID", type: "text", placeholder: "faq-1" },
  { key: "question", label: "Question", type: "text" },
  { key: "answer", label: "Answer", type: "textarea" },
];

const projectBlocksField: FieldDef = {
  key: "blocks",
  label: "Case study blocks",
  type: "union",
  itemLabel: "Block",
  variants: {
    text: {
      label: "Text section",
      fields: [
        { key: "title", label: "Heading", type: "text" },
        { key: "paragraphs", label: "Paragraphs", type: "string-list" },
      ],
    },
    image: {
      label: "Full image",
      fields: [
        { key: "src", label: "Image URL", type: "image" },
        { key: "width", label: "Width (px)", type: "number" },
        { key: "height", label: "Height (px)", type: "number" },
      ],
    },
    double: {
      label: "Two-column images",
      fields: [
        { key: "left", label: "Left image URL", type: "image" },
        { key: "right", label: "Right image URL", type: "image" },
      ],
    },
  },
};

const articleBlocksField: FieldDef = {
  key: "blocks",
  label: "Article blocks",
  type: "union",
  itemLabel: "Block",
  variants: {
    text: {
      label: "Text section",
      fields: [
        { key: "title", label: "Subheading (optional)", type: "text" },
        { key: "paragraphs", label: "Paragraphs", type: "string-list" },
      ],
    },
    image: {
      label: "Image",
      fields: [
        { key: "src", label: "Image URL", type: "image" },
        { key: "alt", label: "Alt text", type: "text" },
        { key: "width", label: "Width (px)", type: "number" },
        { key: "height", label: "Height (px)", type: "number" },
      ],
    },
    quote: {
      label: "Quote",
      fields: [
        { key: "author", label: "Author", type: "text" },
        { key: "text", label: "Quote text", type: "textarea" },
      ],
    },
    double: {
      label: "Two-column images",
      fields: [
        { key: "left", label: "Left image URL", type: "image" },
        { key: "right", label: "Right image URL", type: "image" },
      ],
    },
  },
};

export const COLLECTION_SCHEMAS: Record<string, FieldDef[]> = {
  services: [
    { key: "number", label: "Number", type: "text", placeholder: "01" },
    { key: "title", label: "Service title", type: "text" },
    { key: "text", label: "Description", type: "textarea" },
    {
      key: "image",
      label: "Image URL",
      type: "image",
      placeholder: "/images/services-img-1.jpg",
    },
    { key: "columns", label: "Feature columns", type: "columns", columnCount: 2 },
  ],
  service_details: [
    {
      key: "intro",
      label: "Intro block",
      type: "object",
      fields: [
        { key: "title", label: "Intro heading", type: "text" },
        { key: "image", label: "Feature image URL", type: "image" },
        { key: "columns", label: "Bullet columns", type: "columns", columnCount: 2 },
      ],
    },
    { key: "movingLines", label: "Scrolling marquee lines", type: "string-list" },
    {
      key: "sections",
      label: "Detail sections",
      type: "array",
      itemLabel: "Section",
      fields: [
        { key: "title", label: "Section title", type: "text" },
        { key: "image", label: "Image URL", type: "image" },
        { key: "paragraphs", label: "Paragraphs", type: "string-list" },
        { key: "items", label: "Checklist items", type: "string-list" },
      ],
    },
  ],
  projects: [
    { key: "title", label: "Project title", type: "text" },
    { key: "category", label: "Category", type: "text", placeholder: "UI/UX Design" },
    { key: "badge", label: "Badge", type: "text", placeholder: "Web3" },
    {
      key: "image",
      label: "Cover image URL",
      type: "image",
      placeholder: "/images/portfolio-1.jpg",
    },
  ],
  project_details: [
    {
      key: "info",
      label: "Project metadata",
      type: "array",
      itemLabel: "Info row",
      fields: [
        { key: "title", label: "Label", type: "text", placeholder: "Client" },
        { key: "text", label: "Value", type: "text" },
      ],
    },
    projectBlocksField,
  ],
  team: [
    { key: "name", label: "Full name", type: "text" },
    { key: "role", label: "Role / Title", type: "text" },
    {
      key: "image",
      label: "Portrait URL",
      type: "image",
      placeholder: "/images/member-1.jpg",
    },
    { key: "detailImage", label: "Large detail image URL (optional)", type: "image" },
    {
      key: "socials",
      label: "Social links",
      type: "array",
      itemLabel: "Social",
      fields: socialFields,
    },
  ],
  team_profiles: [
    { key: "bio", label: "Biography", type: "textarea" },
    { key: "email", label: "Email", type: "text" },
    { key: "phone", label: "Phone", type: "text" },
    { key: "address", label: "Address", type: "text" },
    {
      key: "socials",
      label: "Social links",
      type: "array",
      itemLabel: "Social",
      fields: socialFields,
    },
  ],
  posts: [
    { key: "title", label: "Article title", type: "text" },
    { key: "tag", label: "Tag / Category", type: "text", placeholder: "UI/UX" },
    { key: "readTime", label: "Read time", type: "text", placeholder: "5 min read" },
    { key: "excerpt", label: "Excerpt", type: "textarea" },
    {
      key: "image",
      label: "Cover image URL",
      type: "image",
      placeholder: "/images/blog-img-1.jpg",
    },
  ],
  article_details: [
    { key: "date", label: "Publish date", type: "text", placeholder: "January 22, 2026" },
    { key: "author", label: "Author", type: "text" },
    articleBlocksField,
  ],
  awards: [
    { key: "name", label: "Award name", type: "text" },
    { key: "text", label: "Description", type: "textarea" },
    { key: "date", label: "Year / Date", type: "text", placeholder: "2025" },
    { key: "projectSlug", label: "Related project slug", type: "text" },
  ],
  fun_facts: [
    { key: "target", label: "Target number", type: "number" },
    { key: "suffix", label: "Suffix (optional)", type: "text", placeholder: "+" },
    { key: "lines", label: "Label lines", type: "string-list" },
  ],
  faqs: faqItemFields,
  faq_groups: [
    { key: "title", label: "Group title", type: "text" },
    {
      key: "items",
      label: "Questions",
      type: "array",
      itemLabel: "Question",
      fields: faqItemFields,
    },
  ],
  testimonials: [
    { key: "name", label: "Client name", type: "text" },
    { key: "role", label: "Role and company (e.g. Owner, Apex Research)", type: "text" },
    { key: "service", label: "Service they used (e.g. Mobile App)", type: "text" },
    { key: "quote", label: "What the client said (their own words, with permission)", type: "textarea" },
    { key: "avatar", label: "Photo or logo (optional)", type: "image" },
  ],
  process_steps: [
    { key: "number", label: "Step number", type: "text", placeholder: "01" },
    { key: "title", label: "Title", type: "text" },
    { key: "text", label: "Description", type: "textarea" },
  ],
  clients: [
    { key: "name", label: "Client name", type: "text" },
    { key: "image", label: "Logo URL", type: "image" },
    { key: "width", label: "Width (px)", type: "number" },
    { key: "height", label: "Height (px)", type: "number" },
  ],
  digital_clients: [
    { key: "name", label: "Client name", type: "text" },
    { key: "image", label: "Logo URL", type: "image" },
    { key: "width", label: "Width (px)", type: "number" },
    { key: "height", label: "Height (px)", type: "number" },
  ],
  digital_services: [
    { key: "title", label: "Title", type: "text" },
    { key: "text", label: "Description", type: "textarea" },
    { key: "icon", label: "Icon image URL", type: "image" },
    { key: "href", label: "Link path", type: "text", placeholder: "/services" },
  ],
  about_skills: [
    { key: "number", label: "Number", type: "text", placeholder: "01" },
    { key: "title", label: "Title", type: "text" },
    { key: "text", label: "Description", type: "textarea" },
    { key: "href", label: "Link path", type: "text", placeholder: "/services" },
  ],
  about_values: [
    { key: "number", label: "Number", type: "text", placeholder: "01" },
    { key: "title", label: "Title", type: "text" },
    { key: "text", label: "Description", type: "textarea" },
  ],
};

export function defaultFromFields(fields: FieldDef[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const field of fields) {
    if (field.type === "number") out[field.key] = 0;
    else if (field.type === "boolean") out[field.key] = false;
    else if (field.type === "string-list") out[field.key] = [""];
    else if (field.type === "columns") {
      out[field.key] = Array.from({ length: field.columnCount ?? 2 }, () => [""]);
    } else if (field.type === "object") out[field.key] = defaultFromFields(field.fields);
    else if (field.type === "array" || field.type === "union") out[field.key] = [];
    else out[field.key] = "";
  }
  return out;
}

export function defaultForCollection(collection: string): Record<string, unknown> {
  const fields = COLLECTION_SCHEMAS[collection];
  return fields ? defaultFromFields(fields) : {};
}
