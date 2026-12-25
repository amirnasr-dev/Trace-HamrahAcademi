import { ArrowUpRightIcon, CaretLeftIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { Member, Project } from "../data/model";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  heading?: "h2" | "h3";
  project: Project;
  makers: readonly Member[];
}

export function ProjectCard({ heading: Heading = "h2", project, makers }: ProjectCardProps) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-card-copy">
        <Heading>
          <Link to="/projects/$id" params={{ id: project.id }}>
            {project.title}
          </Link>
        </Heading>
        <p>{project.summary}</p>
        <div className="content-meta">
          <span>{makers.length > 1 ? "سازندگان" : "سازنده"}</span>
          {makers.map((maker) => (
            <Link key={maker.id} to="/team/$slug" params={{ slug: maker.slug }}>
              {maker.name} <CaretLeftIcon aria-hidden="true" className="direction-icon meta-chevron" />
            </Link>
          ))}
        </div>
        {project.tags.length > 0 && (
          <ul className="content-tags" aria-label="برچسب‌های پروژه">
            {project.tags.map((tag) => (
              <li key={tag}><bdi>{tag}</bdi></li>
            ))}
          </ul>
        )}
        <div className="project-actions">
          {project.liveUrl && (
            <a className="action action-primary" href={project.liveUrl} aria-label={`نسخهٔ زندهٔ ${project.title}`}>
              <ArrowUpRightIcon aria-hidden="true" /> نسخهٔ زنده
            </a>
          )}
          <Link
            className={project.liveUrl ? "action action-outline" : "action action-primary"}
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
