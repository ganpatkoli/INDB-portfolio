import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import { Seo } from "@/components/seo/seo";
import { seo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { Heading } from "@/components/sections/home/landing-sections";
import { PageHero } from "@/components/sections/page-hero";
import { getPosts } from "@/lib/content";

export async function loader() {
  return { posts: await getPosts() };
}

export function Component() {
  const { posts } = useLoaderData<typeof loader>();
  const [active, setActive] = useState("All");
  const tags = Array.from(new Set(posts.map((p) => p.tag)));
  const shown = active === "All" ? posts : posts.filter((p) => p.tag === active);
  const [pick, ...rest] = shown;

  return (
    <>
      <Seo {...seo.blog} />
      <PageHero title="Blog" crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      <section className="bl-sec container">
        <Heading k="blogPage" label="Latest articles" ghost="Journal" align="center" motion="drop">
          Ideas, tips and <em>updates</em>
        </Heading>

        <div className="bl-layout">
          {/* Topics: a sticky side menu with counts */}
          <aside className="bl-side">
            <h3>Topics</h3>
            <ul>
              {["All", ...tags].map((tag) => (
                <li key={tag}>
                  <button
                    type="button"
                    className={tag === active ? "is-active" : ""}
                    aria-pressed={tag === active}
                    onClick={() => setActive(tag)}
                  >
                    <span>{tag}</span>
                    <small>
                      {tag === "All" ? posts.length : posts.filter((p) => p.tag === tag).length}
                    </small>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="bl-main">
            {pick ? (
              <Link to={`/blog/${pick.slug}`} className="bl-pick">
                <img src={pick.image} alt="" />
                <span className="bl-pick-tag">Editor’s pick</span>
                <span className="bl-pick-text">
                  <small>
                    {pick.tag} · {pick.readTime}
                  </small>
                  <strong>{pick.title}</strong>
                </span>
              </Link>
            ) : null}

            <div className="bl-cards">
              {rest.map((post) => (
                <Link key={post.slug} to={`/blog/${post.slug}`} className="bl-card">
                  <span className="bl-card-img">
                    <img src={post.image} alt="" loading="lazy" />
                  </span>
                  <span className="bl-card-body">
                    <small>
                      {post.tag} · {post.readTime}
                    </small>
                    <strong>{post.title}</strong>
                    <em>{post.excerpt}</em>
                    <span className="bl-card-more">
                      Read more <i aria-hidden="true">→</i>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
