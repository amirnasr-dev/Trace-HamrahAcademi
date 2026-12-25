import { useLanguage } from "../../i18n/messages";
import { members } from "../../data/members";
import { posts } from "../../data/posts";
import { PostCard } from "../../ui/PostCard";

export function BlogPage() {
  const { t } = useLanguage();
  return (
    <section className="blog-page">
      <h1>{t.blog}</h1>
      {posts.map((post) => {
        const author = members.find((member) => member.id === post.authorId);
        return author ? (
          <PostCard key={post.slug} post={post} author={author} />
        ) : null;
      })}
    </section>
  );
}
