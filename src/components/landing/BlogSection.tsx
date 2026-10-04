import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";

export function BlogSection() {
  const [start] = useState(0);
  const visible = 3;

  return (
    <section className="py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              From the OnCRE Blog
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Insights on credit, recovery, and building a business in Nigeria.
            </h2>
          </div>
          <div className="flex max-w-md flex-col gap-4 md:mt-7">
            <p className="text-muted-foreground">
              Practical guides and stories to help Nigerian businesses manage
              credit better.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 self-start rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
            >
              Discover more stories
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {BLOG_POSTS.slice(start, start + visible).map((post) => (
            <Link
              key={post.title}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <article className="flex h-full flex-col">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-widest text-brand">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-navy">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
