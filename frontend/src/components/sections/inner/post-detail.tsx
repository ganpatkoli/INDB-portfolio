import { Img } from "@/components/ui/img";
import { ShareLinks } from "@/components/ui/share-links";
import type { ArticleBlock, ArticleDetail } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface PostDetailProps {
  title: string;
  detail: ArticleDetail;
  /** Absolute URL of this article, used by the share links. */
  url: string;
}

function QuoteIcon() {
  return (
    <svg
      fill="none"
      height="41"
      viewBox="0 0 41 41"
      width="41"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M0.230469 20.4524V37.5953H17.3734V20.4524H5.9448C5.9448 14.1508 11.0718 9.02384 17.3734 9.02384V3.30951C7.9202 3.30951 0.230469 10.9992 0.230469 20.4524Z"
        fill="#E8602E"
      />
      <path
        d="M40.2308 9.02384V3.30951C30.7776 3.30951 23.0879 10.9992 23.0879 20.4524V37.5953H40.2308V20.4524H28.8022C28.8022 14.1508 33.9292 9.02384 40.2308 9.02384Z"
        fill="#E8602E"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="5"
        width="17"
        height="15.5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3.5 10h17M8 3v4M16 3v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.5 20c.9-3.6 3.8-5.5 7.5-5.5s6.6 1.9 7.5 5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Machine-readable date for <time>. Built from local parts so the day never shifts with the time zone. */
function toDateTime(value: string): string | undefined {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function Block({ block, previous }: { block: ArticleBlock; previous?: ArticleBlock }) {
  switch (block.type) {
    case "image":
      return (
        <div className="img-full-container p-t-3" {...reveal("fade-up", { offset: 0 })}>
          <Img
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes="(min-width: 1200px) 1094px, 100vw"
          />
        </div>
      );
    case "double":
      return (
        <div className="double-image p-t-5">
          <div className="image-left" {...reveal("fade-right")}>
            <Img
              src={block.left}
              alt=""
              width={451}
              height={455}
              sizes="(min-width: 992px) 50vw, 100vw"
            />
          </div>
          <div className="image-right" {...reveal("fade-left")}>
            <Img
              src={block.right}
              alt=""
              width={451}
              height={455}
              sizes="(min-width: 992px) 50vw, 100vw"
            />
          </div>
        </div>
      );
    case "quote":
      return (
        <blockquote className="cs-blog-quote text-row-full-center">
          <div className="quote-svg">
            <QuoteIcon />
          </div>
          <div className="cs-quote-text">
            <h6 role="presentation">{block.author}</h6>
            <div className="cs-quote-divider" />
            <p className="cs-paragraph-large">{block.text}</p>
          </div>
        </blockquote>
      );
    case "text": {
      const spacing = previous?.type === "text" ? "p-t-3" : "p-t-5";
      return (
        <div className={`text-row-full-center ${spacing}`}>
          {block.title ? (
            <h2 className="blog-section-title" {...reveal("fade-up", { duration: 500 })}>
              {block.title}
            </h2>
          ) : null}
          {block.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      );
    }
  }
}

export function PostDetail({ title, detail, url }: PostDetailProps) {
  return (
    <section className="cs-post p-b-10" aria-label="Article">
      <div className="container">
        <div className="row project-info">
          <div className="cs-post-meta">
            <p className="cs-post-meta-item">
              <CalendarIcon />
              <time dateTime={toDateTime(detail.date)}>{detail.date}</time>
            </p>
            <span className="cs-post-meta-sep" aria-hidden />
            <p className="cs-post-meta-item">
              <UserIcon />
              <span className="cs-post-meta-by">By</span>
              <span className="cs-post-meta-author">{detail.author}</span>
            </p>
          </div>
          <article className="details-width-content">
            {detail.blocks.map((block, index) => (
              <Block key={index} block={block} previous={detail.blocks[index - 1]} />
            ))}
            <div className="cs-blog-details-divider" />
            <ShareLinks url={url} title={title} />
          </article>
        </div>
      </div>
    </section>
  );
}
