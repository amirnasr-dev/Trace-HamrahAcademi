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
    <article className="post-card">
      <h2>
        <Link to="/blog/$slug" params={{ slug: post.slug }}>
          {post.title}
        </Link>
      </h2>
      <p>{post.summary}</p>
      <p className="content-meta">
        نویسنده{" "}
        <Link to="/team/$slug" params={{ slug: author.slug }}>
          {author.name}
        </Link>
      </p>
      <p className="post-date">
        <time dateTime={post.publishedAt}>
          {dateFormatter.format(new Date(post.publishedAt))}
        </time>
      </p>
      {post.tags.length > 0 && (
        <ul className="content-tags" aria-label="برچسب‌های نوشته">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
