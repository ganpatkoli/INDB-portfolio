import { useLoaderData } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { PageHero } from "@/components/sections/page-hero";
import { TeamGrid } from "@/components/sections/team-grid";
import { getTeam } from "@/lib/content";

export async function loader() {
  return { members: await getTeam() };
}

export function Component() {
  const { members } = useLoaderData<typeof loader>();
  return (
    <>
      <Seo {...seo.team} />
      <PageHero
        title="Our Team"
        crumbs={[{ label: "Home", href: "/" }, { label: "Team" }]}
      />
      <TeamGrid members={members} hideTitle />
      <Cta />
    </>
  );
}
