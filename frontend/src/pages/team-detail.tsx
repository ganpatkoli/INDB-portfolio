import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { Seo } from "@/components/seo/seo";
import { memberSeo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { SkillList } from "@/components/sections/inner/skill-list";
import { TeamDetail } from "@/components/sections/inner/team-detail";
import { PageHero } from "@/components/sections/page-hero";
import { getAboutContent, getTeamMemberBySlug, getTeamProfile } from "@/lib/content";
import { notFound } from "@/lib/not-found";

export async function loader({ params }: LoaderFunctionArgs) {
  const slug = params.slug ?? "";
  const [member, profile, about] = await Promise.all([
    getTeamMemberBySlug(slug),
    getTeamProfile(slug),
    getAboutContent(),
  ]);
  if (!member || !profile) notFound();
  return { member, profile, about };
}

export function Component() {
  const { member, profile, about } = useLoaderData<typeof loader>();
  return (
    <>
      <Seo {...memberSeo(member)} />
      <PageHero
        title={member.name}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Team", href: "/team" },
          { label: "Team Details" },
        ]}
      />
      <TeamDetail member={member} profile={profile} />
      <SkillList skills={about.skills} className="p-b-10" />
      <Cta />
    </>
  );
}
