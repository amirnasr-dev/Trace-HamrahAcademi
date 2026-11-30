import { Link } from "@tanstack/react-router";
import type { Member, Project } from "../data/model";

interface ProjectCardProps {
  project: Project;
  makers: readonly Member[];
}

export function ProjectCard({ project, makers }: ProjectCardProps) {
  return (
    <article>
      {project.cover && (
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          style={{ maxWidth: "100%", height: "auto" }}
        />
      )}
      <h2>
        <Link to="/projects/$id" params={{ id: project.id }}>
          {project.title}
        </Link>
      </h2>
      <p>{project.summary}</p>
      <ul aria-label="سازندگان پروژه">
        {makers.map((maker) => (
          <li key={maker.id}>
            <Link to="/team/$slug" params={{ slug: maker.slug }}>
              {maker.name}
            </Link>
          </li>
        ))}
      </ul>
      {project.tags.length > 0 && (
        <ul aria-label="برچسب‌های پروژه">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
