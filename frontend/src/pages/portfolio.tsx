import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { Heading } from "@/components/sections/home/landing-sections";
import { PageHero } from "@/components/sections/page-hero";
import { getProjects } from "@/lib/content";

export async function loader() {
  return { projects: await getProjects() };
}

export function Component() {
  const { projects } = useLoaderData<typeof loader>();
  const [active, setActive] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <Seo {...seo.portfolio} />
      <PageHero
        title="Portfolio"
        crumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      />

      <section className="pf-sec container">
        <Heading k="portfolioPage" label="Our work" ghost="Work" align="left" motion="rise">
          Things we have <em>built</em>
        </Heading>

        <div className="pf-filters" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={category === active ? "is-active" : ""}
              aria-pressed={category === active}
              onClick={() => setActive(category)}
            >
              <span>{category}</span>
            </button>
          ))}
          <em>
            {shown.length} {shown.length === 1 ? "project" : "projects"}
          </em>
        </div>

        <div className="pf-grid">
          {shown.map((project, i) => (
            <Link
              key={project.slug}
              to={`/portfolio/${project.slug}`}
              className={`pf-card${i % 5 === 0 ? " is-wide" : ""}`}
              aria-label={`View project: ${project.title}`}
            >
              <img src={project.image} alt="" loading="lazy" />
              <span className="pf-idx" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="pf-over">
                <small>{project.category}</small>
                <strong>{project.title}</strong>
                <i aria-hidden="true">↗</i>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
