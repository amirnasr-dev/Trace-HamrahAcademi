import { ArrowUpRightIcon, CaretRightIcon } from "@phosphor-icons/react";
import { Link } from '@tanstack/react-router'
import { members } from '../../data/members'
import type { Project } from '../../data/model'
import { ProjectVisual } from '../../ui/ProjectVisual'

interface ProjectDetailsProps {
  project: Project
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const makers = members.filter(member => project.makerIds.includes(member.id))

  return (
    <article className="project-details">
      <Link className="back-link" to="/projects"><CaretRightIcon aria-hidden="true" className="direction-icon" /> بازگشت به پروژه‌ها</Link>
      <div className="project-detail-hero">
        <div>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        {(project.liveUrl || project.repoUrl) && (
          <div className="project-actions" aria-label="پیوندهای پروژه">
            {project.liveUrl && <a className="action action-primary" href={project.liveUrl}><ArrowUpRightIcon aria-hidden="true" /> نسخهٔ زنده</a>}
            {project.repoUrl && <a className="action action-outline" href={project.repoUrl}>مخزن کد</a>}
          </div>
        )}
        </div>
        <ProjectVisual project={project} />
      </div>
      <div className="project-story">
        <section>
          <h2>مسئله</h2>
          <p>{project.problem}</p>
        </section>
        <section>
          <h2>راه‌حل</h2>
          <p>{project.solution}</p>
        </section>
      </div>

        {project.tools.length > 0 && (
          <>
            <h2>ابزارها</h2>
            <ul>
              {project.tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
          </>
        )}

        <h2>آموخته‌ها</h2>
        <p>{project.lessons}</p>

        {makers.length > 0 && (
          <>
            <h2>سازندگان پروژه</h2>
            <ul>
              {makers.map(maker => (
                <li key={maker.id}>
                  <Link to="/team/$slug" params={{ slug: maker.slug }}>{maker.name}</Link>
                </li>
              ))}
            </ul>
          </>
        )}

    </article>
  )
}
