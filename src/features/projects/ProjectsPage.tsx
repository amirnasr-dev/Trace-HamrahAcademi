import { members } from "../../data/members";
import { projects } from "../../data/projects";
import { ProjectCard } from "../../ui/ProjectCard";

export function ProjectsPage() {
  return (
    <>
      <h1>پروژه‌ها</h1>
      {projects.map((project) => {
        const makers = members.filter((member) =>
          project.makerIds.includes(member.id),
        );
        return (
          <ProjectCard key={project.id} project={project} makers={makers} />
        );
      })}
    </>
  );
}
