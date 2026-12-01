import { Link } from "@tanstack/react-router";
import { members } from "../../data/members";
import { posts } from "../../data/posts";
import { projects } from "../../data/projects";
import { team } from "../../data/team";
import { MemberCard } from "../../ui/MemberCard";
import { PostCard } from "../../ui/PostCard";
import { ProjectCard } from "../../ui/ProjectCard";
import "./home.css";

const featuredProjects = team.featuredProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project) => project !== undefined);

const featuredPosts = team.featuredPostSlugs
  .map((slug) => posts.find((post) => post.slug === slug))
  .filter((post) => post !== undefined)
  .sort((first, second) => second.publishedAt.localeCompare(first.publishedAt));

export function HomePage() {
  return (
    <div className="home tw:grid tw:gap-12">
      <section
        className="home-intro tw:px-5 tw:py-9 tw:sm:px-10 tw:sm:py-14"
        aria-labelledby="home-title"
      >
        <h1 id="home-title">{team.name}</h1>
        <p>{team.intro}</p>
        <div className="home-actions tw:flex tw:flex-wrap tw:gap-3">
          <a className="home-primary" href="#featured-projects">
            دیدن پروژه‌های منتخب
          </a>
          <a href="#team-contact">تماس با اعضا</a>
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-members">
        <div className="home-section-heading">
          <h2 id="home-members">اعضای تیم</h2>
          <Link to="/team">فهرست اعضا</Link>
        </div>
        <ul className="members">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="featured-projects">
        <div className="home-section-heading">
          <h2 id="featured-projects" tabIndex={-1}>
            پروژه‌های منتخب
          </h2>
          <Link to="/projects">همهٔ پروژه‌ها</Link>
        </div>
        <div className="home-cards tw:grid tw:gap-4 tw:md:grid-cols-2">
          {featuredProjects.map((project) => {
            const makers = members.filter((member) =>
              project.makerIds.includes(member.id),
            );
            return (
              <ProjectCard key={project.id} project={project} makers={makers} />
            );
          })}
        </div>
      </section>

      <section className="home-section" aria-labelledby="featured-posts">
        <div className="home-section-heading">
          <h2 id="featured-posts">نوشته‌های منتخب</h2>
          <Link to="/blog">همهٔ نوشته‌ها</Link>
        </div>
        <div className="home-cards tw:grid tw:gap-4 tw:md:grid-cols-2">
          {featuredPosts.map((post) => {
            const author = members.find(
              (member) => member.id === post.authorId,
            );
            return author ? (
              <PostCard key={post.slug} post={post} author={author} />
            ) : null;
          })}
        </div>
      </section>

      <section
        className="home-contact tw:px-5 tw:py-6 tw:sm:px-8"
        aria-labelledby="team-contact"
      >
        <h2 id="team-contact" tabIndex={-1}>
          تماس با اعضا
        </h2>
        <ul className="tw:m-0 tw:mt-4 tw:grid tw:list-none tw:gap-4 tw:p-0 tw:md:grid-cols-2">
          {members.map((member) => (
            <li
              key={member.id}
              className="tw:min-w-0 tw:rounded-xl tw:bg-white tw:p-4"
            >
              <h3>{member.name}</h3>
              {member.contactEmail && !member.isSample ? (
                <a href={`mailto:${member.contactEmail}`}>
                  <bdi>{member.contactEmail}</bdi>
                </a>
              ) : (
                <p>ایمیل عمومی هنوز اعلام نشده است.</p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
