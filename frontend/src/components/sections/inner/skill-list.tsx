import { Link } from "react-router";
import type { AboutSkill } from "@/types/content";
import { reveal } from "@/lib/reveal";

interface SkillListProps {
  skills: AboutSkill[];
  title?: string;
  caption?: string;
  /** Extra class for the section, e.g. "p-b-10" on the team details page. */
  className?: string;
}

/** Numbered skill rows with a left-hand title column. */
export function SkillList({
  skills,
  title = "Skills",
  caption = "Skills・Certificate",
  className = "p-t-10",
}: SkillListProps) {
  return (
    <section className={className} aria-labelledby="skills-title">
      <div className="container-fluid cs-full-width">
        <div className="row cs-skills-wrapper">
          <div className="col-lg-2">
            <div className="title-left">
              <h2 id="skills-title">{title}</h2>
              <span>{caption}</span>
            </div>
          </div>
          <div className="col-lg-10">
            <div className="skills-divider" />
            <div className="cs-skill-items">
              {skills.map((skill) => (
                <div className="cs-skill-item" key={skill.number}>
                  <span>{skill.number}</span>
                  <div className="skill-title">
                    <Link to={skill.href}>
                      <h3 className="cs-btn" {...reveal("fade-up", { duration: 1000 })}>
                        {skill.title}
                      </h3>
                    </Link>
                  </div>
                  <div className="cs-skill-para">
                    <p>{skill.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
