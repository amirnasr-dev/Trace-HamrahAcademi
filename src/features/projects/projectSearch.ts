import { localizeProject } from "../../i18n/content";
import { members } from "../../data/members";
import { projects } from "../../data/projects";

export interface ProjectSearch {
  q?: string;
  member?: string;
  tag?: string;
}

function readSearchValue(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean" || value === null) {
    return String(value);
  }
  return "";
}

export function validateProjectSearch(
  raw: Record<string, unknown>,
): ProjectSearch {
  const search: ProjectSearch = {};
  const q = readSearchValue(raw.q).trim();
  const member = readSearchValue(raw.member);
  const tag = readSearchValue(raw.tag);

  if (q) search.q = q;
  if (member) search.member = member;
  if (tag) search.tag = tag;

  return search;
}

export function filterProjects({ q, member, tag }: ProjectSearch) {
  const query = q?.trim().toLowerCase();
  const maker = members.find((candidate) => candidate.slug === member);
  if (member && !maker) return [];

  return projects.filter((project) => {
    const english = localizeProject(project, "en");
    const searchableText = [project.title, project.summary, english.title, english.summary];
    return (
      (!query || searchableText.some((text) => text.toLowerCase().includes(query))) &&
      (!maker || project.makerIds.includes(maker.id)) &&
      (!tag || project.tags.includes(tag))
    );
  });
}
