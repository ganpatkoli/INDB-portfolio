import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { PostCard } from "@/components/cards/post-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Seo } from "@/components/seo/seo";
import { postLd, postSeo } from "@/lib/page-seo";
import { Cta } from "@/components/sections/cta";
import { PostDetail } from "@/components/sections/inner/post-detail";
import { PageHero } from "@/components/sections/page-hero";
import { SectionTitle } from "@/components/ui/section-title";
import { getArticleDetail, getPostBySlug, getRelatedPosts } from "@/lib/content";
import { notFound } from "@/lib/not-found";
import { siteConfig } from "@/lib/site-config";

export async function loader({ params }: LoaderFunctionArgs) {
  const slug = params.slug ?? "";
  const [post, detail, related] = await Promise.all([
    getPostBySlug(slug),
    getArticleDetail(slug),
    getRelatedPosts(slug, 3),
  ]);
  if (!post || !detail) notFound();
  return { post, detail, related };
}

export function Component() {
  const { post, detail, related } = useLoaderData<typeof loader>();
  return (
    <>
      <Seo {...postSeo(post)} />
      <PageHero
        title={post.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "Blog Details" },
        ]}
      />
      <JsonLd data={postLd(post, detail)} />
      <PostDetail
        title={post.title}
        detail={detail}
        url={`${siteConfig.url}/blog/${post.slug}`}
      />
      <section className="cs-blog p-b-10" aria-label="Similar articles">
        <div className="container">
          <div className="row cs-blog-items">
            <div className="blog-container">
              <SectionTitle caption="Similar Blog" title="Similar Blog" />
            </div>
            {related.map((item) => (
              <div key={item.slug} className="col-lg-4 col-sm-6 cs-gutter-20">
                <PostCard post={item} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
