import { TeamCard } from "@/components/cards/team-card";
import { SectionTitle } from "@/components/ui/section-title";
import type { TeamMember } from "@/types/content";

interface TeamGridProps {
  members: TeamMember[];
  caption?: string;
  title?: string;
  /** Hides the visible heading when the page banner already carries the title. */
  hideTitle?: boolean;
  /** Section spacing/background classes. */
  className?: string;
}

export function TeamGrid({
  members,
  caption = "Team",
  title = "Our Professional Team",
  hideTitle = false,
  className = "p-tb-10 cs-bg-secondary",
}: TeamGridProps) {
  return (
    <section className={`cs-team ${className}`} aria-label={title}>
      <div className="container">
        <div className="row members">
          {hideTitle ? null : <SectionTitle caption={caption} title={title} />}
          {members.map((member) => (
            <div key={member.slug} className="col-lg-3 col-sm-6 cs-gutter-20">
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
