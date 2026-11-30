import { Link } from "@tanstack/react-router";
import type { Member } from "../data/model";

export function MemberCard({ member }: { member: Member }) {
  return (
    <li className="member-card">
      <h3>
        <Link to="/team/$slug" params={{ slug: member.slug }}>
          {member.name}
        </Link>
      </h3>
      <p>{member.role}</p>
    </li>
  );
}
