import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { Seo } from "@/components/seo/seo";
import { projectSeo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { ProjectDetail } from "@/components/sections/inner/project-detail";
import { PageHero } from "@/components/sections/page-hero";
import { getProjectBySlug, getProjectDetail } from "@/lib/content";
import { notFound } from "@/lib/not-found";

export async function loader({ params }: LoaderFunctionArgs) {
  const slug = params.slug ?? "";
  const [project, detail] = await Promise.all([
    getProjectBySlug(slug),
    getProjectDetail(slug),
  ]);
  if (!project || !detail) notFound();
  return { project, detail };
}

export function Component() {
  const { project, detail } = useLoaderData<typeof loader>();
  return (
    <>
      <Seo {...projectSeo(project)} />
      <PageHero
        title={project.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: "Portfolio Details" },
        ]}
      />
      <ProjectDetail info={detail.info} blocks={detail.blocks} />
      <Cta />
    </>
  );
}
