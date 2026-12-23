import { useLoaderData } from "react-router";
import { ClientsWall, Testimonials } from "@/components/sections/home/testimonials";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { AboutSplit } from "@/components/sections/home/about-split";
import { HeroDigital } from "@/components/sections/home/hero-digital";
import {
  Comparison,
  EngagementModels,
  FinalCta,
  Industries,
  LandingFaq,
  Numbers,
  ProcessTimeline,
} from "@/components/sections/home/landing-sections";
import { ServicesShowcase } from "@/components/sections/home/services-showcase";
import { getHomeContent, getTestimonials } from "@/lib/content";
import { useSiteContent } from "@/lib/site-content";

export async function loader() {
  const [home, testimonials] = await Promise.all([getHomeContent(), getTestimonials()]);
  return { home, testimonials };
}

export function Component() {
  const { home, testimonials } = useLoaderData<typeof loader>();
  const { landing } = useSiteContent();

  return (
    <>
      <Seo {...seo.home} />
      <HeroDigital content={home.digitalHero} />
      <AboutSplit
        title={landing.about.title}
        paragraphs={landing.about.paragraphs}
        points={landing.about.points}
        badge={{ target: landing.about.badgeNumber, lines: [landing.about.badgeLabel] }}
        cta={{ label: landing.about.ctaLabel, href: landing.about.ctaHref }}
      />
      <ServicesShowcase />
      <EngagementModels />
      <ProcessTimeline />
      <Industries />
      <Numbers />
      <ClientsWall />
      <Testimonials items={testimonials} />
      <Comparison />
      <LandingFaq />
      <FinalCta />
    </>
  );
}
