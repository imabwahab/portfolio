import { FiArrowUpRight, FiClock } from "react-icons/fi";
import { publishedPosts as posts } from "../../data/social-proof.js";
import { FadeIn, Section } from "./Section.jsx";

function PostCard({ post }) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="chip">{post.tag}</span>
        {post.url ? (
          <FiArrowUpRight aria-hidden="true" className="text-muted transition-colors group-hover:text-accent" />
        ) : (
          <span className="mono text-muted">Coming soon</span>
        )}
      </div>
      <h3 className="mt-6 text-xl font-semibold leading-snug transition-colors group-hover:text-accent">{post.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
      <p className="mono mt-auto flex items-center gap-3 pt-6 text-muted">
        {post.date} <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-1">
          <FiClock aria-hidden="true" /> {post.readTime}
        </span>
      </p>
    </>
  );

  return post.url ? (
    <a href={post.url} target="_blank" rel="noreferrer" className="card group flex h-full flex-col p-6 md:p-7">
      {body}
    </a>
  ) : (
    <article className="card group flex h-full flex-col p-6 md:p-7">{body}</article>
  );
}

/** Shows published posts only (those with a url); hidden while there are none. */
function Blog() {
  if (posts.length === 0) return null;

  return (
    <Section id="blog" label="Writing" title="Notes from the build." aside="Write-ups on building full-stack products: interfaces, APIs, data and integrations.">
      <ul className="grid gap-3 md:grid-cols-3">
        {posts.map((post, i) => (
          <FadeIn as="li" key={post.title} delay={i * 0.06}>
              <PostCard post={post} />
          </FadeIn>
        ))}
      </ul>
    </Section>
  );
}

export default Blog;
