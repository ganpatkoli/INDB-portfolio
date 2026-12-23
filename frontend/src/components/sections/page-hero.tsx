import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/seo";
import type { Crumb } from "@/types/content";
import { reveal } from "@/lib/reveal";
import { useSiteContent } from "@/lib/site-content";

interface PageHeroProps {
  title: string;
  crumbs: Crumb[];
}

/** Inner-page banner with breadcrumb and the page's single h1. */
export function PageHero({ title, crumbs }: PageHeroProps) {
  const { images } = useSiteContent();
  return (
    <section aria-labelledby="page-title">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            // The current page (last crumb) has no link; Google accepts a missing "item" there.
            ...(crumb.href ? { item: absoluteUrl(crumb.href) } : {}),
          })),
        }}
      />
      <div className="cs-bread-container">
        <div className="cs-bread-img">
          <Img
            src={images.pageBannerImage}
            alt=""
            width={1920}
            height={340}
            sizes="100vw"
            priority
          />
        </div>
        <div className="cs-bread-content">
          <div className="cs-bread">
            <nav aria-label="Breadcrumb">
              <ul>
                {crumbs.map((crumb, index) => {
                  const isLast = index === crumbs.length - 1;
                  const isFirst = index === 0;
                  const text = `${isFirst ? "-- " : ""}${crumb.label}${isLast ? " --" : ""}`;
                  return (
                    <li key={crumb.label}>
                      {isLast || !crumb.href ? (
                        <span aria-current="page">{text}</span>
                      ) : (
                        <Link to={crumb.href}>{text}</Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
            <h1
              id="page-title"
              {...reveal("fade-up", { duration: 500, immediate: true })}
            >
              {title}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
