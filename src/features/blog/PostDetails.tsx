import { ArrowLeftIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { members } from "../../data/members";
import type { Post } from "../../data/model";
import { posts } from "../../data/posts";

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function PostDetails({ post }: { post: Post }) {
  const author = members.find((member) => member.id === post.authorId);
  const otherPosts = posts.filter((candidate) => candidate.slug !== post.slug);
  const paragraphs = post.body
    .split(/\r?\n(?:[^\S\r\n]*\r?\n)+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="post-details">
      <Link to="/blog"><CaretRightIcon aria-hidden="true" className="direction-icon" /> بازگشت به وبلاگ</Link>
      <article className="post-article">
        <h1>{post.title}</h1>
        {author && (
          <p>
            نویسنده{" "}
            <Link to="/team/$slug" params={{ slug: author.slug }}>
              {author.name} <CaretLeftIcon aria-hidden="true" className="direction-icon meta-chevron" />
            </Link>
          </p>
        )}
        <p>
          <time dateTime={post.publishedAt}>
            {dateFormatter.format(new Date(post.publishedAt))}
          </time>
        </p>
        {post.tags.length > 0 && (
          <ul className="content-tags" aria-label="برچسب‌های نوشته">
            {post.tags.map((tag) => (
              <li key={tag}>
                <bdi>{tag}</bdi>
              </li>
            ))}
          </ul>
        )}
        <div className="post-body">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
      {otherPosts.length > 0 && (
        <section aria-labelledby="other-posts">
          <h2 id="other-posts">نوشته‌های دیگر</h2>
          <ul>
            {otherPosts.map((otherPost) => (
              <li key={otherPost.slug}>
                <Link to="/blog/$slug" params={{ slug: otherPost.slug }}>
                  <ArrowLeftIcon aria-hidden="true" className="direction-icon" /> {otherPost.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
