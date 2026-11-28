import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SITE, pageHead } from "@/config/site";
import { formatDate, getBlogPosts } from "@/lib/content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const all = getBlogPosts();
    const i = all.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    return { slug: params.slug, index: i };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getBlogPosts()[loaderData.index] : undefined;
    if (!p) return pageHead({ path: "/blog", title: "Post not found" });
    return pageHead({
      path: `/blog/${p.slug}`,
      title: p.data.title,
      description: p.data.summary,
      image: p.data.image,
      article: { date: p.data.date, author: SITE.author.name },
    });
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { index } = Route.useLoaderData();
  const all = getBlogPosts();
  const post = all[index];
  if (!post) return null;
  const nextPost = index > 0 ? all[index - 1] : undefined;
  const prevPost = index < all.length - 1 ? all[index + 1] : undefined;
  const d = post.data;

  return (
    <main>
      <article className="max-w-[56rem] mx-auto px-4 sm:px-6 py-12 md:py-16">
        <header className="space-y-4 max-w-[38rem] mb-10">
          <Link to="/blog" className="inline-block font-sans text-xs text-link underline underline-offset-4">
            ← Back to Blog
          </Link>
          <h1 className="page-title rise">{d.title}</h1>
          <p className="font-sans text-xs text-fg-muted pt-1 flex flex-wrap items-center gap-2">
            <time dateTime={d.date.toISOString()}>{formatDate(d.date)}</time>
            {d.tags.length > 0 && (
              <>
                <span>·</span>
                <span>{d.tags.join(" · ")}</span>
              </>
            )}
          </p>
        </header>

        <div className="prose article-body max-w-[38rem]" dangerouslySetInnerHTML={{ __html: post.html }} />

        {(prevPost || nextPost) && (
          <nav aria-label="Adjacent blog posts" className="max-w-[38rem] grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 pt-8 border-t border-rule font-sans">
            {prevPost ? (
              <Link to="/blog/$slug" params={{ slug: prevPost.slug }} className="group text-left">
                <span className="text-xs uppercase tracking-wider text-fg-muted block mb-1">← Previous Post</span>
                <span className="font-serif text-sm text-fg group-hover:text-link transition-colors line-clamp-2">{prevPost.data.title}</span>
              </Link>
            ) : <div />}
            {nextPost && (
              <Link to="/blog/$slug" params={{ slug: nextPost.slug }} className="group text-right">
                <span className="text-xs uppercase tracking-wider text-fg-muted block mb-1">Next Post →</span>
                <span className="font-serif text-sm text-fg group-hover:text-link transition-colors line-clamp-2">{nextPost.data.title}</span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </main>
  );
}
