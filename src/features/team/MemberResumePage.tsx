import { formatNumber, useLanguage } from "../../i18n/messages";
import { localizeMember, localizePost, localizeProject } from "../../i18n/content";
import { CaretLeftIcon, ArrowUpRightIcon, CaretRightIcon, CircleIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { Member } from "../../data/model";
import { posts } from "../../data/posts";
import { projects } from "../../data/projects";
import "./resume.css";

function HistorySection({
  title,
  entries,
}: {
  title: string;
  entries: Member["experience"];
}) {
  if (entries.length === 0) return null;

  return (
    <section className="resume-section">
      <h2>{title}</h2>
      <ul className="resume-list">
        {entries.map((entry) => (
          <li key={`${entry.title}-${entry.period}`}>
            <h3>{entry.title}</h3>
            {entry.period && <p className="resume-period">{entry.period}</p>}
            <p>{entry.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function MemberResumePage({ member: sourceMember }: { member: Member }) {
  const { language, t } = useLanguage();
  const member = localizeMember(sourceMember, language);
  const memberProjects = projects.filter((project) =>
    project.makerIds.includes(member.id),
  );
  const memberPosts = posts.filter((post) => post.authorId === member.id);

  return (
    <div className="resume-page">
      <Link className="resume-back" to="/team">
        <CaretRightIcon aria-hidden="true" className="direction-icon" /> {t.backTeam}
      </Link>

      <div className="resume-layout">
        <div className="resume-identity">
          <div className="resume-profile">
            {member.avatar ? (
              <img className="resume-avatar" src={member.avatar} alt="" />
            ) : (
              <span className="member-mark resume-avatar" aria-hidden="true">
                {formatNumber(member.slug === "member-a" ? 1 : 2, language, { minimumIntegerDigits: 2 })}
              </span>
            )}
            <div className="resume-profile-copy">
              <h1 className={member.isSample ? "resume-sample-name" : undefined}>{member.name}</h1>
              <p className="resume-role">{member.role}</p>
              <p className={member.available ? "availability" : "resume-unavailable"}>
                {member.available && <CircleIcon aria-hidden="true" className="availability-icon" weight="fill" />}
                {member.available ? t.available : t.unavailable}
              </p>
            </div>
          </div>
          {member.pdfUrl ? (
            <a className="action action-primary resume-download" href={member.pdfUrl} download>
              <DownloadSimpleIcon aria-hidden="true" weight="bold" />
              {member.isSample
                ? t.sampleResume
                : t.downloadResume}
            </a>
          ) : !member.isSample && (
            <button
              className="action action-primary resume-download"
              type="button"
              onClick={() => window.print()}
            >
              <DownloadSimpleIcon aria-hidden="true" weight="bold" />
              {t.printResume}
            </button>
          )}

          {(member.contactEmail || member.contactPhone || member.links.length > 0) && (
            <section className="resume-contact">
              <h2>{t.contactMethods}</h2>
              <ul className="resume-list">
                {member.contactEmail && (
                  <li>
                    <a href={`mailto:${member.contactEmail}`}>
                      <bdi>{member.contactEmail}</bdi>
                    </a>
                  </li>
                )}
                {member.contactPhone && (
                  <li>
                    <a href={`tel:${member.contactPhone}`}>
                      {t.phone} <bdi dir="ltr">{member.contactPhone}</bdi>
                    </a>
                  </li>
                )}
                {member.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url}>{link.label} {link.url.startsWith("https:") && <ArrowUpRightIcon aria-hidden="true" />}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}

        </div>

        <div className="resume-content">
          {member.bio && (
            <section className="resume-section">
              <h2>{t.about}</h2>
              <p>{member.bio}</p>
            </section>
          )}
          {member.skills.length > 0 && (
            <section className="resume-section">
              <h2>{t.skills}</h2>
              <ul className="resume-list resume-skills">
                {member.skills.map((skill) => (
                  <li key={skill}>
                    <bdi>{skill}</bdi>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {language === "en" && [...member.experience, ...member.education].some((entry) => entry.period) && (
            <p className="resume-calendar-note">{t.calendarNote}</p>
          )}
          <HistorySection title={t.experience} entries={member.experience} />
          <HistorySection title={t.education} entries={member.education} />
          {memberProjects.length > 0 && (
            <section className="resume-section">
              <h2>{t.projects}</h2>
              <ul className="resume-list">
                {memberProjects.map((project) => (
                  <li key={project.id}>
                    <Link to="/projects/$id" params={{ id: project.id }}>
                      {localizeProject(project, language).title} <CaretLeftIcon aria-hidden="true" className="direction-icon" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {memberPosts.length > 0 && (
            <section className="resume-section">
              <h2>{t.posts}</h2>
              <ul className="resume-list">
                {memberPosts.map((post) => (
                  <li key={post.slug}>
                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                      {localizePost(post, language).title} <CaretLeftIcon aria-hidden="true" className="direction-icon" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
