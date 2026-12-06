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
      <h3>
        <Link to="/team/$slug" params={{ slug: member.slug }}>
          {member.name}
        </Link>
      </h3>
      <p>{member.role}</p>
      {showAvailability && member.available && <p>آمادهٔ همکاری</p>}
    </li>
  );
}
