import type { Project } from "../data/model";

export function ProjectVisual({ project }: { project: Project }) {
  if (!project.cover) return null;

  return (
    <img className="project-visual" src={project.cover.src} alt={project.cover.alt} loading="lazy" />
  );
}
