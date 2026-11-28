import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/config/site";
import { formatDate, getBlogPosts } from "@/lib/content";
import { Main, PageHeader } from "@/components/site/bits";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      path: "/blog",
      title: "Blog",
      description: "General notes, essays, and reflections by Shiwakshi Rashmi.",
    }),
  component: BlogIndex,
});

function BlogIndex() {
  const posts = getBlogPosts();

  return (
    <Main>
      <PageHeader
        eyebrow="Notes & essays"
        title="Blog"
        lede="General writing, observations, and shorter pieces outside the formal research journal."
      />

      {posts.length === 0 ? (
        <p className="font-serif italic text-fg-secondary py-6">
          No posts published yet.
        </p>
      ) : (
        <div>
          {posts.map((post) => {
            const d = post.data;
            return (
              <article key={post.slug} className="space-y-3 py-6 border-b border-rule reveal">
                <div className="font-sans text-xs text-fg-muted flex flex-wrap items-center gap-2">
                  <time dateTime={d.date.toISOString()}>{formatDate(d.date)}</time>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-normal text-fg leading-snug">
                  <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-link transition-colors">
                    {d.title}
                  </Link>
                </h2>
                <p className="summary">{d.summary}</p>
                <div className="pt-2 grid grid-cols-[minmax(0,1fr)_auto] gap-3 font-sans text-xs">
                  <div className="min-w-0 flex flex-wrap gap-2 text-fg-muted">
                    {d.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <Link to="/blog/$slug" params={{ slug: post.slug }} className="text-link underline underline-offset-2">
                    Read →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </Main>
  );
}
