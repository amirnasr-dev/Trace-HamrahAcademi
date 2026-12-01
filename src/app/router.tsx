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
import { HomePage } from "../features/home/HomePage";
import { ProjectDetails } from "../features/projects/ProjectDetails";
import { ProjectsPage } from "../features/projects/ProjectsPage";
import { validateProjectSearch } from "../features/projects/projectSearch";
import { MemberCard } from "../ui/MemberCard";
import { Layout } from "./Layout";

function MissingPage() {
  return (
    <>
      <h1>صفحه پیدا نشد</h1>
      <Link to="/">بازگشت به خانه</Link>
    </>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
  notFoundComponent: MissingPage,
});

function MemberList() {
  return (
    <ul className="members">
      {members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </ul>
  );
}

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const teamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/team",
  component: () => (
    <>
      <h1>اعضای تیم</h1>
      <MemberList />
    </>
  ),
});

const memberRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/team/$slug",
  loader: ({ params }) => {
    const member = members.find((candidate) => candidate.slug === params.slug);
    if (!member) throw notFound();
    return member;
  },
  component: MemberPage,
});

function MemberPage() {
  const member = memberRoute.useLoaderData();
  const memberProjects = projects.filter((project) =>
    project.makerIds.includes(member.id),
  );
  const memberPosts = posts.filter((post) => post.authorId === member.id);

  return (
    <>
      <Link to="/team">بازگشت به اعضا</Link>
      <h1>{member.name}</h1>
      <p className="role">{member.role}</p>
      <p>{member.bio}</p>
      {memberProjects.length > 0 && (
        <>
          <h2>پروژه‌ها</h2>
          <ul>
            {memberProjects.map((project) => (
              <li key={project.id}>
                <Link to="/projects/$id" params={{ id: project.id }}>
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      {memberPosts.length > 0 && (
        <>
          <h2>نوشته‌ها</h2>
          <ul>
            {memberPosts.map((post) => (
              <li key={post.slug}>
                <Link to="/blog/$slug" params={{ slug: post.slug }}>
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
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
  component: PostDetails,
});

function PostDetails() {
  const post = postRoute.useLoaderData();
  const author = members.find((member) => member.id === post.authorId);
  return (
    <>
      <Link to="/blog">بازگشت به وبلاگ</Link>
      <h1>{post.title}</h1>
      {author && (
        <p>
          نویسنده{" "}
          <Link to="/team/$slug" params={{ slug: author.slug }}>
            {author.name}
          </Link>
        </p>
      )}
      <p>{post.body}</p>
    </>
  );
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
