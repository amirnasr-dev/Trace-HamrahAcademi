import { formatNumber, useLanguage } from "../i18n/messages";
import { CaretRightIcon } from "@phosphor-icons/react";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  notFound,
} from "@tanstack/react-router";
import { members } from "../data/members";
import { posts } from "../data/posts";
import { projects } from "../data/projects";
import { BlogPage } from "../features/blog/BlogPage";
import { PostDetails } from "../features/blog/PostDetails";
import { HomePage } from "../features/home/HomePage";
import { ProjectDetails } from "../features/projects/ProjectDetails";
import { ProjectsPage } from "../features/projects/ProjectsPage";
import { validateProjectSearch } from "../features/projects/projectSearch";
import { AvailabilityFilter } from "../features/team/AvailabilityFilter.jsx";
import { validateAvailabilitySearch } from "../features/team/availabilityFilter.js";
import { MemberResumePage } from "../features/team/MemberResumePage";
import { MemberCard } from "../ui/MemberCard";
import { Layout } from "./Layout";

function MissingPage() {
  const { language, t } = useLanguage();
  return (
    <section className="missing-page">
      <span className="missing-code" aria-hidden="true">{formatNumber(404, language)}</span>
      <h1>{t.missing}</h1>
      <div className="missing-actions tw:flex tw:flex-wrap tw:justify-center">
        <Link className="action action-primary" to="/">
          {t.backHome} <CaretRightIcon aria-hidden="true" weight="bold" className="direction-icon" />
        </Link>
        <Link className="action action-outline" to="/team">
          {t.teamMembers}
        </Link>
      </div>
    </section>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: MissingPage,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const teamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/team",
  validateSearch: validateAvailabilitySearch,
  component: TeamRoute,
});

function TeamRoute() {
  const { language, t } = useLanguage();
  const { available } = teamRoute.useSearch();
  const navigate = teamRoute.useNavigate();
  const isAvailabilityFilterOn = available === true;
  const visibleMembers = isAvailabilityFilterOn
    ? members.filter((member) => member.available)
    : members;

  return (
    <section className="team-page">
      <h1>{t.teamMembers}</h1>
      <div className="team-tools">
        <AvailabilityFilter
          checked={isAvailabilityFilterOn}
          onChange={(checked) => {
            void navigate({ search: checked ? { available: true } : {} });
          }}
        />
        <span role="status">
          {visibleMembers.length > 0 && `${formatNumber(visibleMembers.length, language)} ${visibleMembers.length === 1 ? t.memberCount : t.membersCount}`}
        </span>
      </div>
      {visibleMembers.length > 0 ? (
        <ul className="members">
          {visibleMembers.map((member) => (
            <MemberCard key={member.id} member={member} heading="h2" showAvailability showSkills />
          ))}
        </ul>
      ) : (
        <p role="status">{t.noAvailable}</p>
      )}
    </section>
  );
}

const memberRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/team/$slug",
  loader: ({ params }) => {
    const member = members.find((candidate) => candidate.slug === params.slug);
    if (!member) throw notFound();
    return member;
  },
  component: MemberResumeRoute,
});

function MemberResumeRoute() {
  return <MemberResumePage member={memberRoute.useLoaderData()} />;
}

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects",
  validateSearch: validateProjectSearch,
  component: ProjectsRoute,
});

function ProjectsRoute() {
  const search = projectsRoute.useSearch();
  const navigate = projectsRoute.useNavigate();

  return (
    <ProjectsPage
      search={search}
      onSearchChange={(next) => {
        void navigate({ search: next });
      }}
    />
  );
}

const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects/$id",
  loader: ({ params }) => {
    const project = projects.find((candidate) => candidate.id === params.id);
    if (!project) throw notFound();
    return project;
  },
  component: ProjectDetailsRoute,
});

function ProjectDetailsRoute() {
  return <ProjectDetails project={projectRoute.useLoaderData()} />;
}

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogPage,
});

const postRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  loader: ({ params }) => {
    const post = posts.find((candidate) => candidate.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  component: PostDetailsRoute,
});

function PostDetailsRoute() {
  return <PostDetails post={postRoute.useLoaderData()} />;
}

const routeTree = rootRoute.addChildren([
  homeRoute,
  teamRoute,
  memberRoute,
  projectsRoute,
  projectRoute,
  blogRoute,
  postRoute,
]);

export const router = createRouter({
  routeTree,
  defaultNotFoundComponent: MissingPage,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
