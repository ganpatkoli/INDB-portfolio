import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import type { Post } from "@/types/content";

interface PostCardProps {
  post: Post;
  /** Offsets the card vertically, as in the original slider. */
  zigzag?: boolean;
  /** Heading level exposed to assistive technology: 3 under a section title, 2 straight under the page title. */
  level?: 2 | 3;
}

export function PostCard({ post, zigzag = false, level = 3 }: PostCardProps) {
  const href = `/blog/${post.slug}`;
  return (
    <div className={`cs-blog-item${zigzag ? " cs-zigzag" : ""}`}>
      <div className="cs-blog-img">
        <Link to={href} tabIndex={-1} aria-hidden>
          <Img
            className="cs-blog-image-zoom"
            src={post.image}
            alt=""
            width={420}
            height={215}
            sizes="(min-width: 992px) 33vw, (min-width: 576px) 50vw, 100vw"
          />
        </Link>
      </div>
      <div className="cs-blog-item-content">
        <div className="cs-blog-info">
          <p className="cs-blog-tag">{post.tag}</p>
          <p className="cs-blog-time">
            <Img src="/images/time-icon.svg" alt="" width={19} height={19} />
            {post.readTime}
          </p>
        </div>
        <div className="cs-blog-title">
          <Link to={href}>
            <h5 aria-level={level}>{post.title}</h5>
          </Link>
        </div>
        <div className="cs-blog-text-btn">
          <div className="cs-blog-excert">
            <p>{post.excerpt}</p>
          </div>
          <div className="cs-blog-btn">
            <Link className="svg-btn" to={href} aria-label={`Read more: ${post.title}`}>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
