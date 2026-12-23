import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import type { TeamMember } from "@/types/content";

/** Visual size comes from the tag; the exposed level sits one below the section title. */
const LEVEL = { "aria-level": 3 } as const;

interface TeamCardProps {
  member: TeamMember;
  variant?: "default" | "style-2";
}

export function TeamCard({ member, variant = "default" }: TeamCardProps) {
  const compact = variant === "style-2";
  const href = `/team/${member.slug}`;
  return (
    <div className={`member${compact ? " member-style-2" : ""}`}>
      <div className="member-img">
        {/* The name below is the keyboard and screen reader link; this one is for the mouse. */}
        <Link className="member-img-link" to={href} tabIndex={-1} aria-hidden>
          <Img
            src={member.image}
            alt={`Portrait of ${member.name}`}
            width={311}
            height={351}
            sizes="(min-width: 992px) 25vw, (min-width: 576px) 50vw, 100vw"
          />
        </Link>
        <div className="member-social">
          {member.socials.map((social) => (
            <a
              key={social.label}
              className="cs-btn"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on ${social.label}`}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
      <div className={compact ? "member-info-style-2" : "member-info"}>
        <Link to={href}>
          {compact ? (
            <h4 {...LEVEL}>{member.name}</h4>
          ) : (
            <h6 className="cs-btn" {...LEVEL}>
              {member.name}
            </h6>
          )}
        </Link>
        <p>{member.role}</p>
      </div>
    </div>
  );
}
