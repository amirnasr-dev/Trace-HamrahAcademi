import { formatDate, useLanguage } from "../i18n/messages";
import { localizeMember, localizePost } from "../i18n/content";
import { CaretLeftIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import type { Member, Post } from "../data/model";

interface PostCardProps {
  heading?: "h2" | "h3";
  post: Post;
  author: Member;
}

export function PostCard({ heading: Heading = "h2", post: sourcePost, author }: PostCardProps) {
  const { language, t } = useLanguage();
  const post = localizePost(sourcePost, language);
  return (
    <article className="post-card">
      <Heading>
        <Link to="/blog/$slug" params={{ slug: post.slug }}>
          {post.title}
        </Link>
        <CaretLeftIcon aria-hidden="true" weight="bold" className="direction-icon post-chevron" />
      </Heading>
      <p>{post.summary}</p>
      <div className="content-meta">
        <span>
          {t.author}{" "}
          <Link to="/team/$slug" params={{ slug: author.slug }}>
            {localizeMember(author, language).name} <CaretLeftIcon aria-hidden="true" weight="bold" className="direction-icon meta-chevron" />
          </Link>
        </span>
        <time dateTime={post.publishedAt}>
          {formatDate(post.publishedAt, language)}
        </time>
      </div>
      {post.tags.length > 0 && (
        <ul className="content-tags" aria-label={t.postTags}>
          {post.tags.map((tag) => (
            <li key={tag}><bdi>{tag}</bdi></li>
          ))}
        </ul>
      )}
    </article>
  );
}
