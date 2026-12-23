import { reveal } from "@/lib/reveal";

interface SectionTitleProps {
  caption: string;
  title: string;
  /** Heading level. Use "h2" for section titles; the page hero owns the only h1. */
  as?: "h2" | "h3";
}

/** Small caption above a section heading, shared by most sections. */
export function SectionTitle({ caption, title, as: Heading = "h2" }: SectionTitleProps) {
  return (
    <>
      <div className="heading-caption">
        <span>{caption}</span>
      </div>
      <div className="section-title">
        <Heading {...reveal("fade-up", { duration: 500 })}>{title}</Heading>
      </div>
    </>
  );
}
