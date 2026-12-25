import { CaretLeftIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { Member, Post } from "../data/model";

interface PostCardProps {
  heading?: "h2" | "h3";
  post: Post;
  author: Member;
}

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function PostCard({ heading: Heading = "h2", post, author }: PostCardProps) {
  return (
    <article className="post-card">
      <Heading>
        <Link to="/blog/$slug" params={{ slug: post.slug }}>
          {post.title}
        </Link>
        <CaretLeftIcon aria-hidden="true" className="direction-icon post-chevron" />
      </Heading>
      <p>{post.summary}</p>
      <div className="content-meta">
        <span>
          نویسنده{" "}
          <Link to="/team/$slug" params={{ slug: author.slug }}>
            {author.name} <CaretLeftIcon aria-hidden="true" className="direction-icon meta-chevron" />
          </Link>
        </span>
        <time dateTime={post.publishedAt}>
          {dateFormatter.format(new Date(post.publishedAt))}
        </time>
      </div>
      {post.tags.length > 0 && (
        <ul className="content-tags" aria-label="برچسب‌های نوشته">
          {post.tags.map((tag) => (
            <li key={tag}><bdi>{tag}</bdi></li>
          ))}
        </ul>
      )}
    </article>
  );
}
