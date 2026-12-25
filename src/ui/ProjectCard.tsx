import { useLanguage } from "../i18n/messages";
import { localizeMember, localizeProject } from "../i18n/content";
import { ArrowUpRightIcon, CaretLeftIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { Member, Project } from "../data/model";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  heading?: "h2" | "h3";
  project: Project;
  makers: readonly Member[];
}

export function ProjectCard({ heading: Heading = "h2", project: sourceProject, makers }: ProjectCardProps) {
  const { language, t } = useLanguage();
  const project = localizeProject(sourceProject, language);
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
          <span>{makers.length > 1 ? t.makers : t.maker}</span>
          {makers.map((maker) => (
            <Link key={maker.id} to="/team/$slug" params={{ slug: maker.slug }}>
              {localizeMember(maker, language).name} <CaretLeftIcon aria-hidden="true" weight="bold" className="direction-icon meta-chevron" />
            </Link>
          ))}
        </div>
        {project.tags.length > 0 && (
          <ul className="content-tags" aria-label={t.projectTags}>
            {project.tags.map((tag) => (
              <li key={tag}><bdi>{tag}</bdi></li>
            ))}
          </ul>
        )}
        <div className="project-actions">
          {project.liveUrl && (
            <a className="action action-primary" href={project.liveUrl} aria-label={`${t.liveOf} ${project.title}`}>
              <ArrowUpRightIcon aria-hidden="true" weight="bold" /> {t.live}
            </a>
          )}
          <Link
            className={project.liveUrl ? "action action-outline" : "action action-primary"}
            to="/projects/$id"
            params={{ id: project.id }}
            aria-label={`${t.projectDetailsOf} ${project.title}`}
          >
            {t.projectDetails}
          </Link>
        </div>
      </div>
    </article>
  );
}
