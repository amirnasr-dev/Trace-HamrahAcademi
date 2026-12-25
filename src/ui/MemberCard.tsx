import { formatNumber, useLanguage } from "../i18n/messages";
import { localizeMember } from "../i18n/content";
import { CaretLeftIcon, CircleIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { Member } from "../data/model";

export function MemberCard({
  member: sourceMember,
  heading: Heading,
  showAvailability = false,
  showSkills = false,
}: {
  member: Member;
  heading: "h2" | "h3";
  showAvailability?: boolean;
  showSkills?: boolean;
}) {
  const { language, t } = useLanguage();
  const member = localizeMember(sourceMember, language);
  return (
    <li className="member-card member-profile-card">
      {member.avatar ? (
        <img className="member-mark" src={member.avatar} alt="" />
      ) : (
        <span className="member-mark" aria-hidden="true">{formatNumber(member.slug === "member-a" ? 1 : 2, language, { minimumIntegerDigits: 2 })}</span>
      )}
      <div className="member-card-copy">
        <Heading>
          <Link to="/team/$slug" params={{ slug: member.slug }}>
            {member.name}
          </Link>
        </Heading>
        <p className="member-card-role">{member.role}</p>
        {showAvailability && member.available && <p className="availability"><CircleIcon aria-hidden="true" className="availability-icon" weight="fill" />{t.available}</p>}
      </div>
      <CaretLeftIcon aria-hidden="true" weight="bold" className="direction-icon card-chevron" />
      {showSkills && member.skills.length > 0 && (
        <ul className="content-tags" aria-label={`${t.skillsOf} ${member.name}`}>
          {member.skills.slice(0, 3).map((skill) => (
            <li key={skill}><bdi>{skill}</bdi></li>
          ))}
        </ul>
      )}
    </li>
  );
}
