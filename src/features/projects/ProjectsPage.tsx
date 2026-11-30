import { useState } from "react";
import { members } from "../../data/members";
import { projects } from "../../data/projects";
import { ProjectCard } from "../../ui/ProjectCard";
import {
  filterProjects,
  validateProjectSearch,
  type ProjectSearch,
} from "./projectSearch";

type ProjectsPageProps =
  | { search?: undefined; onSearchChange?: undefined }
  | { search: ProjectSearch; onSearchChange: (search: ProjectSearch) => void };

const tags = [...new Set(projects.flatMap((project) => project.tags))];
const countFormatter = new Intl.NumberFormat("fa-IR");

export function ProjectsPage({ search, onSearchChange }: ProjectsPageProps) {
  const [localSearch, setLocalSearch] = useState<ProjectSearch>({});
  const activeSearch = search ?? localSearch;
  const { q = "", member = "", tag = "" } = activeSearch;
  const searchKey = JSON.stringify([q, member, tag]);
  const [draft, setDraft] = useState({ searchKey, value: q });

  if (draft.searchKey !== searchKey) {
    setDraft({ searchKey, value: q });
  }

  const results = filterProjects(activeSearch);
  const unknownMember =
    member && !members.some((candidate) => candidate.slug === member);
  const unknownTag = tag && !tags.includes(tag);

  function updateSearch(next: Record<string, unknown>) {
    const updatedSearch = validateProjectSearch(next);
    setDraft({ searchKey, value: updatedSearch.q ?? "" });
    const commitSearch = onSearchChange ?? setLocalSearch;
    commitSearch(updatedSearch);
  }

  return (
    <>
      <h1>پروژه‌ها</h1>
      <form
        className="tw:flex tw:flex-wrap tw:items-end tw:gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          updateSearch({ ...activeSearch, q: draft.value });
        }}
      >
        <label>
          جست‌وجو در عنوان و خلاصه
          <input
            className="tw:block"
            type="search"
            name="q"
            value={draft.value}
            onChange={(event) =>
              setDraft({ searchKey, value: event.target.value })
            }
          />
        </label>

        <label>
          سازنده
          <select
            className="tw:block"
            name="member"
            value={member}
            onChange={(event) =>
              updateSearch({ ...activeSearch, member: event.target.value })
            }
          >
            <option value="">همهٔ سازنده‌ها</option>
            {unknownMember && <option value={member}>سازندهٔ ناشناخته</option>}
            {members.map((candidate) => (
              <option key={candidate.id} value={candidate.slug}>
                {candidate.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          برچسب
          <select
            className="tw:block"
            name="tag"
            value={tag}
            onChange={(event) =>
              updateSearch({ ...activeSearch, tag: event.target.value })
            }
          >
            <option value="">همهٔ برچسب‌ها</option>
            {unknownTag && <option value={tag}>برچسب ناشناخته</option>}
            {tags.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <button type="submit">اعمال</button>
        <button
          type="button"
          disabled={!q && !member && !tag && !draft.value}
          onClick={() => updateSearch({})}
        >
          پاک‌کردن فیلترها
        </button>
      </form>

      <p className="tw:mt-4" role="status">
        {results.length
          ? `${countFormatter.format(results.length)} پروژه`
          : "پروژه‌ای با این فیلترها پیدا نشد."}
      </p>

      {results.map((project) => {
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
