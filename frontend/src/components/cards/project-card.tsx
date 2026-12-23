import { Link } from "react-router";
import { Img } from "@/components/ui/img";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import type { Project } from "@/types/content";

interface ProjectCardProps {
  project: Project;
  /** Intrinsic image size, used to reserve space. Defaults to the portrait grid image. */
  width?: number;
  height?: number;
  sizes?: string;
}

export function ProjectCard({
  project,
  width = 409,
  height = 451,
  sizes = "(min-width: 992px) 33vw, (min-width: 576px) 50vw, 100vw",
}: ProjectCardProps) {
  const href = `/portfolio/${project.slug}`;
  return (
    <div className="project-item">
      <div className="project-img">
        <Img
          src={project.image}
          alt={project.title}
          width={width}
          height={height}
          sizes={sizes}
        />
        <div className="project-hover">
          <Link to={href} aria-label={`View project: ${project.title}`}>
            <span className="project-hover-text">{project.badge}</span>
            <div className="portfolio-btn svg-btn">
              <ArrowIcon />
            </div>
          </Link>
        </div>
      </div>
      <Link className="project-title-link" to={href}>
        <h4 aria-level={3}>{project.title}</h4>
      </Link>
      <p>{project.category}</p>
    </div>
  );
}
