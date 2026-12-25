import { formatNumber, useLanguage } from "../../i18n/messages";
import { localizeMember } from "../../i18n/content";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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

export function ProjectsPage({ search, onSearchChange }: ProjectsPageProps) {
  const router = useRouter();
  const { language, t } = useLanguage();
  const [localSearch, setLocalSearch] = useState<ProjectSearch>({});
  const activeSearch = search ?? localSearch;
  const { q = "", member = "", tag = "" } = activeSearch;
  const [draft, setDraft] = useState<{ query: string; value: string } | null>(null);
  const draftValue = draft?.query === q ? draft.value : q;

  useEffect(() => {
    return router.history.subscribe(({ action }) => {
      if (action.type === "BACK" || action.type === "FORWARD" || action.type === "GO") {
        setDraft(null);
      }
    });
  }, [router]);

  const results = filterProjects(activeSearch);
  const unknownMember =
    member && !members.some((candidate) => candidate.slug === member);
  const unknownTag = tag && !tags.includes(tag);

  function updateSearch(next: Record<string, unknown>) {
    const updatedSearch = validateProjectSearch(next);
    const commitSearch = onSearchChange ?? setLocalSearch;
    commitSearch(updatedSearch);
  }

  return (
    <section className="projects-page">
      <h1>{t.projects}</h1>
      <form
        className="project-filter"
        onSubmit={(event) => {
          event.preventDefault();
          setDraft(null);
          updateSearch({ ...activeSearch, q: draftValue });
        }}
      >
        <label>
          {t.search}
          <input
            className="tw:block tw:w-full tw:min-w-0 tw:min-h-[44px]!"
            type="search"
            name="q"
            value={draftValue}
            onChange={(event) => setDraft({ query: q, value: event.target.value })}
          />
        </label>

        <label>
          {t.maker}
          <span className="select-field">
            <select
              className="tw:block tw:w-full tw:min-w-0 tw:min-h-[44px]!"
              name="member"
              value={member}
              onChange={(event) =>
                updateSearch({ ...activeSearch, member: event.target.value })
              }
            >
              <option value="">{t.allMakers}</option>
              {unknownMember && <option value={member}>{t.unknownMaker}</option>}
              {members.map((candidate) => (
                <option key={candidate.id} value={candidate.slug}>
                  {localizeMember(candidate, language).name}
                </option>
              ))}
            </select>
            <CaretDownIcon aria-hidden="true" className="select-icon" />
          </span>
        </label>

        <label>
          {t.tag}
          <span className="select-field">
            <select
              className="tw:block tw:w-full tw:min-w-0 tw:min-h-[44px]!"
              name="tag"
              value={tag}
              onChange={(event) =>
                updateSearch({ ...activeSearch, tag: event.target.value })
              }
            >
              <option value="">{t.allTags}</option>
              {unknownTag && <option value={tag}>{t.unknownTag}</option>}
              {tags.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <CaretDownIcon aria-hidden="true" className="select-icon" />
          </span>
        </label>

        <div className="project-filter-actions">
          <button className="tw:min-h-[44px]!" type="submit">{t.apply}</button>
          <button
            type="button"
            className="tw:min-h-[44px]!"
            disabled={!q && !member && !tag && !draftValue}
            onClick={() => {
              setDraft(null);
              updateSearch({});
            }}
          >
            {t.clear}
          </button>
        </div>
      </form>

      <p className="tw:mt-4" role="status">
        {results.length
          ? `${formatNumber(results.length, language)} ${results.length === 1 ? t.projectCount : t.projectsCount}`
          : t.noProjects}
      </p>

      <div className="project-grid">
        {results.map((project) => {
          const makers = members.filter((member) =>
            project.makerIds.includes(member.id),
          );
          return (
            <ProjectCard key={project.id} project={project} makers={makers} />
          );
        })}
      </div>
    </section>
  );
}
