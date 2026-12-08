import { Link } from "@tanstack/react-router";
import type { Member, Project } from "../data/model";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  makers: readonly Member[];
}

export function ProjectCard({ project, makers }: ProjectCardProps) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-card-copy">
        <h2>
          <Link to="/projects/$id" params={{ id: project.id }}>
            {project.title}
          </Link>
        </h2>
        <p>{project.summary}</p>
        <ul className="content-meta" aria-label="سازندگان پروژه">
          {makers.map((maker) => (
            <li key={maker.id}>
              <Link to="/team/$slug" params={{ slug: maker.slug }}>
                {maker.name}
              </Link>
            </li>
          ))}
        </ul>
        {project.tags.length > 0 && (
          <ul className="content-tags" aria-label="برچسب‌های پروژه">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <div className="project-actions">
          {project.liveUrl && (
            <a className="action action-primary" href={project.liveUrl} aria-label={`نسخهٔ زندهٔ ${project.title}`}>
              <span aria-hidden="true">↗</span> نسخهٔ زنده
            </a>
          )}
          <Link
            className="action action-outline"
            to="/projects/$id"
            params={{ id: project.id }}
            aria-label={`جزئیات پروژهٔ ${project.title}`}
          >
            جزئیات پروژه
          </Link>
        </div>
      </div>
    </article>
  );
}
