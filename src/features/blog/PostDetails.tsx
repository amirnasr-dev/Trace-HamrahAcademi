import { formatDate, useLanguage } from "../../i18n/messages";
import { localizeMember, localizePost } from "../../i18n/content";
import { ArrowLeftIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { members } from "../../data/members";
import type { Post } from "../../data/model";
import { posts } from "../../data/posts";

export function PostDetails({ post: sourcePost }: { post: Post }) {
  const { language, t } = useLanguage();
  const post = localizePost(sourcePost, language);
  const author = members.find((member) => member.id === post.authorId);
  const otherPosts = posts.filter((candidate) => candidate.slug !== post.slug);
  const paragraphs = post.body
    .split(/\r?\n(?:[^\S\r\n]*\r?\n)+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="post-details">
      <Link to="/blog"><CaretRightIcon aria-hidden="true" className="direction-icon" /> {t.backBlog}</Link>
      <article className="post-article">
        <h1>{post.title}</h1>
        {author && (
          <p>
            {t.author}{" "}
            <Link to="/team/$slug" params={{ slug: author.slug }}>
              {localizeMember(author, language).name} <CaretLeftIcon aria-hidden="true" className="direction-icon meta-chevron" />
            </Link>
          </p>
        )}
        <p>
          <time dateTime={post.publishedAt}>
            {formatDate(post.publishedAt, language)}
          </time>
        </p>
        {post.tags.length > 0 && (
          <ul className="content-tags" aria-label={t.postTags}>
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
          <h2 id="other-posts">{t.otherPosts}</h2>
          <ul>
            {otherPosts.map((otherPost) => (
              <li key={otherPost.slug}>
                <Link to="/blog/$slug" params={{ slug: otherPost.slug }}>
                  <ArrowLeftIcon aria-hidden="true" className="direction-icon" /> {localizePost(otherPost, language).title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
