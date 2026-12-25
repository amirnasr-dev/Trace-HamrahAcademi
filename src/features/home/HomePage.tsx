import { ArrowLeftIcon, CaretLeftIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";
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
    <div className="home">
      <section className="home-intro" aria-labelledby="home-title">
        <div className="home-intro-copy">
          <h1 id="home-title"><span>{team.name}</span></h1>
          <p>{team.intro}</p>
          <p className="home-description">{team.description}</p>
          <div className="home-actions">
            <a className="action action-primary" href="#featured-projects">
              <ArrowLeftIcon aria-hidden="true" className="direction-icon" /> دیدن پروژه‌ها
            </a>
            <a className="action action-outline" href="#team-contact">
              <EnvelopeSimpleIcon aria-hidden="true" /> تماس با اعضا
            </a>
          </div>
        </div>
        <div className="home-showcase-frame">
          <img
            className="home-showcase"
            src="/brand/hero-storefronts.png"
            alt="پیش‌نمایش فروشگاه‌های Convention و ناردونه"
            width={1672}
            height={941}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-members">
        <div className="home-section-heading">
          <h2 id="home-members">اعضای تیم</h2>
          <Link to="/team">
            فهرست اعضا <CaretLeftIcon aria-hidden="true" className="direction-icon home-section-chevron" />
          </Link>
        </div>
        <ul className="members">
          {members.map((member) => (
            <MemberCard heading="h3" key={member.id} member={member} />
          ))}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="featured-projects">
        <div className="home-section-heading">
          <h2 id="featured-projects" tabIndex={-1}>پروژه‌های منتخب</h2>
          <Link to="/projects">
            همهٔ پروژه‌ها <CaretLeftIcon aria-hidden="true" className="direction-icon home-section-chevron" />
          </Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project) => {
            const makers = members.filter((member) =>
              project.makerIds.includes(member.id),
            );
            return (
              <ProjectCard heading="h3" key={project.id} project={project} makers={makers} />
            );
          })}
        </div>
      </section>

      <section className="home-section" aria-labelledby="featured-posts">
        <div className="home-section-heading">
          <h2 id="featured-posts">نوشته‌های منتخب</h2>
          <Link to="/blog">
            همهٔ نوشته‌ها <CaretLeftIcon aria-hidden="true" className="direction-icon home-section-chevron" />
          </Link>
        </div>
        <div className="home-cards tw:grid tw:gap-4 tw:md:grid-cols-2">
          {featuredPosts.map((post) => {
            const author = members.find(
              (member) => member.id === post.authorId,
            );
            return author ? (
              <PostCard heading="h3" key={post.slug} post={post} author={author} />
            ) : null;
          })}
        </div>
      </section>

      <section
        className="home-contact"
        aria-labelledby="team-contact"
      >
        <h2 id="team-contact" tabIndex={-1}>
          تماس با اعضا
        </h2>
        <ul className="members">
          {members.map(({ id, name, contactEmail, contactPhone, isSample }) => (
            <li key={id} className="member-card">
              <h3>{name}</h3>
              {!isSample && contactEmail && (
                <a href={`mailto:${contactEmail}`}>
                  <bdi>{contactEmail}</bdi>
                </a>
              )}
              {!isSample && contactPhone && (
                <a href={`tel:${contactPhone}`}>
                  تلفن <bdi dir="ltr">{contactPhone}</bdi>
                </a>
              )}
              {(isSample || (!contactEmail && !contactPhone)) && (
                <p>راه تماس عمومی هنوز اعلام نشده است.</p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
