import {
  createRootRoute, createRoute, createRouter, Link, notFound,
} from '@tanstack/react-router'
import { members } from '../data/members'
import type { Post, Project } from '../data/model'
import { MemberCard } from '../ui/MemberCard'
import { PostCard } from '../ui/PostCard'
import { ProjectCard } from '../ui/ProjectCard'
import { Layout } from './Layout'

function MissingPage() {
  return <><h1>صفحه پیدا نشد</h1><Link to="/">بازگشت به خانه</Link></>
}

const rootRoute = createRootRoute({ component: Layout, notFoundComponent: MissingPage })

function MemberList() {
  return <ul className="members">{members.map(member => <MemberCard key={member.id} member={member} />)}</ul>
}

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <>
      <h1>معرفی تیم</h1>
      <p>برای آشنایی با نقش هر عضو، نام او را انتخاب کنید.</p>
      <h2>اعضای تیم</h2>
      <MemberList />
    </>
  ),
})

const teamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/team',
  component: () => <><h1>اعضای تیم</h1><MemberList /></>,
})

const memberRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/team/$slug',
  loader: ({ params }) => {
    const member = members.find(candidate => candidate.slug === params.slug)
    if (!member) throw notFound()
    return member
  },
  component: MemberPage,
})

function MemberPage() {
  const member = memberRoute.useLoaderData()
  return (
    <>
      <Link to="/team">بازگشت به اعضا</Link>
      <h1>{member.name}</h1>
      <p className="role">{member.role}</p>
      <p>{member.bio}</p>
    </>
  )
}

// Temporary destinations until the projects and blog pages are ready.
const sampleProject: Project = {
  id: 'team-site',
  title: 'پروژهٔ نمونه',
  summary: 'نمونهٔ یک پروژه با دو سازنده.',
  problem: 'نمایش سهم هر دو عضو در یک پروژهٔ مشترک.',
  solution: 'اتصال پروژه به شناسهٔ هر دو عضو.',
  tools: ['React'],
  tags: ['react'],
  lessons: 'یک پروژه می‌تواند چند سازنده داشته باشد.',
  makerIds: ['m-a', 'm-b'],
  cover: null,
}

const samplePost: Post = {
  slug: 'note-a',
  title: 'نوشتهٔ نمونه',
  summary: 'نمونه‌ای برای نمایش نام نویسنده و تاریخ روی کارت.',
  body: 'این متن نمونه برای بررسی مسیر نوشته و پیوند نویسنده است.',
  authorId: 'm-a',
  publishedAt: '2026-11-29',
  tags: ['react'],
}

const sampleMakers = members.filter(member => sampleProject.makerIds.includes(member.id))

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects',
  component: () => (
    <>
      <h1>پروژه‌ها</h1>
      <ProjectCard project={sampleProject} makers={sampleMakers} />
    </>
  ),
})

const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects/$id',
  loader: ({ params }) => {
    if (params.id !== sampleProject.id) throw notFound()
  },
  component: () => <><h1>{sampleProject.title}</h1><Link to="/projects">بازگشت به پروژه‌ها</Link></>,
})

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog',
  loader: () => {
    const author = members.find(member => member.id === samplePost.authorId)
    if (!author) throw notFound()
    return author
  },
  component: BlogPreview,
})

function BlogPreview() {
  const author = blogRoute.useLoaderData()
  return (
    <>
      <h1>وبلاگ</h1>
      <PostCard post={samplePost} author={author} />
    </>
  )
}

const postRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog/$slug',
  loader: ({ params }) => {
    if (params.slug !== samplePost.slug) throw notFound()
  },
  component: () => <><h1>{samplePost.title}</h1><Link to="/blog">بازگشت به وبلاگ</Link></>,
})

const routeTree = rootRoute.addChildren([
  homeRoute, teamRoute, memberRoute, projectsRoute, projectRoute, blogRoute, postRoute,
])

export const router = createRouter({ routeTree, defaultNotFoundComponent: MissingPage })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
