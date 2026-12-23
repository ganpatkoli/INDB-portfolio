import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { Seo } from "@/components/seo/seo";
import { serviceSeo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { ServiceDetail } from "@/components/sections/inner/service-detail";
import { PageHero } from "@/components/sections/page-hero";
import { getServiceBySlug, getServiceDetail } from "@/lib/content";
import { notFound } from "@/lib/not-found";

export async function loader({ params }: LoaderFunctionArgs) {
  const slug = params.slug ?? "";
  const [service, detail] = await Promise.all([
    getServiceBySlug(slug),
    getServiceDetail(slug),
  ]);
  if (!service || !detail) notFound();
  return { service, detail };
}

export function Component() {
  const { service, detail } = useLoaderData<typeof loader>();
  return (
    <>
      <Seo {...serviceSeo(service)} />
      <PageHero
        title={service.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Service Details" },
        ]}
      />
      <ServiceDetail
        movingLines={detail.movingLines}
        intro={detail.intro}
        sections={detail.sections}
      />
      <Cta />
    </>
  );
}
