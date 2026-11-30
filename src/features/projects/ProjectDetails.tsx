import { Link } from '@tanstack/react-router'
import { members } from '../../data/members'
import type { Project } from '../../data/model'

interface ProjectDetailsProps {
  project: Project
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const makers = members.filter(member => project.makerIds.includes(member.id))

  return (
    <>
      <Link to="/projects">بازگشت به پروژه‌ها</Link>
      <article>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>

        <h2>مسئله</h2>
        <p>{project.problem}</p>

        <h2>راه‌حل</h2>
        <p>{project.solution}</p>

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

        {(project.liveUrl || project.repoUrl) && (
          <>
            <h2>پیوندهای پروژه</h2>
            <ul>
              {project.liveUrl && <li><a href={project.liveUrl}>نسخهٔ زنده</a></li>}
              {project.repoUrl && <li><a href={project.repoUrl}>مخزن کد</a></li>}
            </ul>
          </>
        )}
      </article>
    </>
  )
}
