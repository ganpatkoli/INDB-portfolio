import { pathToFileURL } from "node:url";
import bcrypt from "bcryptjs";
import { createServer } from "vite";
import { env } from "../config/env.js";
import { runMigrations } from "./migrate.js";
import { pool } from "./pool.js";

async function upsertContent(collection, items) {
  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    const slug = item.slug ?? `${collection}-${index + 1}`;
    await pool.query(
      `INSERT INTO content_items (collection, slug, data, published, sort_order)
       VALUES ($1, $2, $3::jsonb, true, $4)
       ON CONFLICT (collection, slug) DO NOTHING`,
      [collection, slug, JSON.stringify(item.data ?? item), index],
    );
  }
}

async function upsertRecordMap(collection, mapObj, defaultEntry) {
  const entries = Object.entries(mapObj);
  if (defaultEntry) entries.push(["default", defaultEntry]);
  for (let index = 0; index < entries.length; index += 1) {
    const [slug, data] = entries[index];
    await pool.query(
      `INSERT INTO content_items (collection, slug, data, published, sort_order)
       VALUES ($1, $2, $3::jsonb, true, $4)
       ON CONFLICT (collection, slug) DO NOTHING`,
      [collection, slug, JSON.stringify(data), index],
    );
  }
}

async function upsertSetting(key, value) {
  await pool.query(
    `INSERT INTO site_settings (key, value, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (key) DO NOTHING`,
    [key, JSON.stringify(value)],
  );
}

export async function seedDatabase() {
  await runMigrations();

  const passwordHash = await bcrypt.hash(env.adminPassword, 12);
  await pool.query(
    `INSERT INTO admin_users (name, email, password_hash, role)
     VALUES ('Administrator', $1, $2, 'admin')
     ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
    [env.adminEmail, passwordHash],
  );

  // Remove collections/settings belonging to removed home variants
  await pool.query(`DELETE FROM content_items WHERE collection = ANY($1::text[])`, [
    ["service_highlights", "personal_services", "personal_testimonials", "skills"],
  ]);
  await pool.query(`DELETE FROM site_settings WHERE key = 'personal_projects'`);

  const vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "silent",
    optimizeDeps: { noDiscovery: true },
  });

  try {
    const [
      aboutMod,
      articleMod,
      awardsMod,
      bookingMod,
      clientsMod,
      comingSoonMod,
      contactMod,
      ctaMod,
      digitalServicesMod,
      faqGroupsMod,
      faqsMod,
      funFactsMod,
      homeContentMod,
      postsMod,
      ,
      processMod,
      projectDetailsMod,
      projectsMod,
      serviceDetailsMod,
      servicesMod,
      teamProfileMod,
      teamMod,
      testimonialsMod,
      siteConfigMod,
    ] = await Promise.all([
      vite.ssrLoadModule("/src/data/about.ts"),
      vite.ssrLoadModule("/src/data/article.ts"),
      vite.ssrLoadModule("/src/data/awards.ts"),
      vite.ssrLoadModule("/src/data/booking.ts"),
      vite.ssrLoadModule("/src/data/clients.ts"),
      vite.ssrLoadModule("/src/data/coming-soon.ts"),
      vite.ssrLoadModule("/src/data/contact.ts"),
      vite.ssrLoadModule("/src/data/cta.ts"),
      vite.ssrLoadModule("/src/data/digital-services.ts"),
      vite.ssrLoadModule("/src/data/faq-groups.ts"),
      vite.ssrLoadModule("/src/data/faqs.ts"),
      vite.ssrLoadModule("/src/data/fun-facts.ts"),
      vite.ssrLoadModule("/src/data/home-content.ts"),
      vite.ssrLoadModule("/src/data/posts.ts"),
      vite.ssrLoadModule("/src/data/pricing.ts"),
      vite.ssrLoadModule("/src/data/process.ts"),
      vite.ssrLoadModule("/src/data/project-details.ts"),
      vite.ssrLoadModule("/src/data/projects.ts"),
      vite.ssrLoadModule("/src/data/service-details.ts"),
      vite.ssrLoadModule("/src/data/services.ts"),
      vite.ssrLoadModule("/src/data/team-profile.ts"),
      vite.ssrLoadModule("/src/data/team.ts"),
      vite.ssrLoadModule("/src/data/testimonials.ts"),
      vite.ssrLoadModule("/src/lib/site-config.ts"),
    ]);

    await upsertContent("services", servicesMod.services);
    await upsertRecordMap(
      "service_details",
      serviceDetailsMod.serviceDetails,
      serviceDetailsMod.defaultServiceDetail,
    );
    await upsertContent("projects", projectsMod.projects);
    await upsertRecordMap(
      "project_details",
      projectDetailsMod.projectDetails,
      projectDetailsMod.defaultProjectDetail,
    );
    await upsertContent("team", teamMod.team);
    await upsertRecordMap(
      "team_profiles",
      teamProfileMod.teamProfiles,
      teamProfileMod.defaultTeamProfile,
    );
    await upsertContent("posts", postsMod.posts);
    await upsertRecordMap(
      "article_details",
      articleMod.articleDetails,
      articleMod.defaultArticleDetail,
    );
    await upsertContent("awards", awardsMod.awards);
    await upsertContent("fun_facts", funFactsMod.funFacts);
    await upsertContent(
      "faqs",
      faqsMod.faqs.map((item) => ({ slug: item.id, data: item })),
    );
    await upsertContent("faq_groups", faqGroupsMod.faqGroups);
    await upsertContent("testimonials", testimonialsMod.testimonials);
    await upsertContent("process_steps", processMod.processSteps);
    await upsertContent("clients", clientsMod.clients);
    await upsertContent("digital_clients", clientsMod.digitalClients);
    await upsertContent("digital_services", digitalServicesMod.digitalServices);
    await upsertContent("about_skills", aboutMod.aboutSkills);
    await upsertContent("about_values", aboutMod.aboutValues);

    await upsertSetting("general", siteConfigMod.siteConfig);
    await upsertSetting("seo", {
      title: "INDB Tech Solutions | Web & Mobile App Development Company in India (Indore)",
      description: siteConfigMod.siteConfig.description,
      keywords:
        "INDB, INDB Tech, INDB Tech Solutions, software company in Indore, web development company in Indore, mobile app development Indore, CRM, IVR solutions, SEO services Indore, IT staffing services, staff augmentation, dedicated development team",
    });
    await pool.query(
      `INSERT INTO site_settings (key, value, updated_at)
       VALUES ('home', $1::jsonb, NOW())
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
      [
        JSON.stringify({
          digitalHero: homeContentMod.digitalHero,
          aboutStatement: homeContentMod.aboutStatement,
          digitalFeature: homeContentMod.digitalFeature,
          digitalMovingLines: homeContentMod.digitalMovingLines,
          aboutParagraphs: homeContentMod.aboutParagraphs,
        }),
      ],
    );
    await pool.query(
      `INSERT INTO site_settings (key, value, updated_at)
       VALUES ('about', $1::jsonb, NOW())
       ON CONFLICT (key) DO UPDATE SET
         value = jsonb_set(
           site_settings.value,
           '{feature}',
           (EXCLUDED.value->'feature') || COALESCE(site_settings.value->'feature', '{}'::jsonb),
           true
         ),
         updated_at = NOW()`,
      [
        JSON.stringify({
          intro: aboutMod.aboutBlock,
          feature: aboutMod.aboutFeature,
        }),
      ],
    );
    await upsertSetting("booking", bookingMod.bookingContent);
    await upsertSetting("contact", {
      contactInfo: contactMod.contactInfo,
      liveChat: contactMod.liveChat,
      serviceOptions: contactMod.serviceOptions,
      budgetOptions: contactMod.budgetOptions,
    });
    await upsertSetting("cta", ctaMod.ctaContent);
    await upsertSetting("coming_soon", comingSoonMod.comingSoon);
  } finally {
    await vite.close();
  }

  return env.adminEmail;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const email = await seedDatabase();
  await pool.end();
  console.log(`Seeded Digital Agency website data and administrator ${email}`);
}
