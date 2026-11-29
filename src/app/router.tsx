import {
  createRootRoute, createRoute, createRouter, Link, notFound,
} from '@tanstack/react-router'
import { members } from '../data/members'
import { MemberCard } from '../ui/MemberCard'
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
const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects',
  component: () => (
    <><h1>پروژه‌ها</h1><p>فهرست موقت پروژه‌ها</p>
      <Link to="/projects/$id" params={{ id: 'team-site' }}>نمایش پروژهٔ نمونه</Link></>
  ),
})

const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects/$id',
  loader: ({ params }) => { if (params.id !== 'team-site') throw notFound() },
  component: () => <><h1>پروژهٔ نمونه</h1><Link to="/projects">بازگشت به پروژه‌ها</Link></>,
})

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog',
  component: () => (
    <><h1>وبلاگ</h1><p>فهرست موقت نوشته‌ها</p>
      <Link to="/blog/$slug" params={{ slug: 'note-a' }}>نمایش نوشتهٔ نمونه</Link></>
  ),
})

const postRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog/$slug',
  loader: ({ params }) => { if (params.slug !== 'note-a') throw notFound() },
  component: () => <><h1>نوشتهٔ نمونه</h1><Link to="/blog">بازگشت به وبلاگ</Link></>,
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
