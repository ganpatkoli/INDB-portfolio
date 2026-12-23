import { ProjectCard } from "@/components/cards/project-card";
import type { Project } from "@/types/content";

interface ProjectGridProps {
  projects: Project[];
}

/** Three-column project grid. Every second card in a row is offset (zigzag), as in the original. */
export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="container">
      <div className="row cs-project-grid">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className={`col-lg-4 col-sm-6${index % 3 === 1 ? " cs-zigzag" : ""}`}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}
