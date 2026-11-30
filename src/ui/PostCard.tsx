import { Link } from "@tanstack/react-router";
import type { Member, Post } from "../data/model";

interface PostCardProps {
  post: Post;
  author: Member;
}

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function PostCard({ post, author }: PostCardProps) {
  return (
    <article>
      <h2>
        <Link to="/blog/$slug" params={{ slug: post.slug }}>
          {post.title}
        </Link>
      </h2>
      <p>{post.summary}</p>
      <p>
        نویسنده{" "}
        <Link to="/team/$slug" params={{ slug: author.slug }}>
          {author.name}
        </Link>
      </p>
      <p>
        <time dateTime={post.publishedAt}>
          {dateFormatter.format(new Date(post.publishedAt))}
        </time>
      </p>
      {post.tags.length > 0 && (
        <ul aria-label="برچسب‌های نوشته">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
