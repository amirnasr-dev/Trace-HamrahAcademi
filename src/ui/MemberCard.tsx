import { Link } from "@tanstack/react-router";
import type { Member } from "../data/model";

export function MemberCard({
  member,
  showAvailability = false,
}: {
  member: Member;
  showAvailability?: boolean;
}) {
  return (
    <li className="member-card">
      {member.avatar ? (
        <img className="member-mark" src={member.avatar} alt="" />
      ) : (
        <span className="member-mark" aria-hidden="true">{member.slug === "member-a" ? "۰۱" : "۰۲"}</span>
      )}
      <div className="member-card-copy">
        <h3>
          <Link to="/team/$slug" params={{ slug: member.slug }}>
            {member.name}
          </Link>
        </h3>
        <p className="member-card-role">{member.role}</p>
        {showAvailability && member.available && <p className="availability">آمادهٔ همکاری</p>}
      </div>
    </li>
  );
}
