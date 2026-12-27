import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/content/blog";
import { breadcrumbLd, seoMeta } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/blog/")({
  head: () =>
    seoMeta({
      title: "Blog — File Transfer Guides & Comparisons | ShareDrop IO",
      description:
        "Guides and comparisons on browser file sharing: phone to PC transfers, WebRTC explained, AirDrop alternatives and more.",
      path: "/blog",
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
        ]),
      ],
    }),
  component: BlogIndex,
});

function BlogIndex() {
  const [query, setQuery] = useState("");
  const [featured, ...rest] = BLOG_POSTS;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rest;
    return BLOG_POSTS.filter((p) =>
      [p.title, p.description, p.category, ...(p.tags ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query, rest]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <h1 className="text-3xl font-bold sm:text-4xl">File transfer guides & comparisons</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Practical advice on moving files between devices — written by the ShareDrop IO editorial
        team. {BLOG_POSTS.length} articles and counting.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {BLOG_CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            to="/blog/category/$category"
            params={{ category: c.slug }}
            className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold hover:border-primary/50"
          >
            {c.name}
          </Link>
        ))}
      </div>

      <label className="mt-6 block">
        <span className="sr-only">Search articles</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles — e.g. iPhone, WebRTC, large files"
          className="w-full rounded-full border border-border bg-card px-5 py-3 text-sm outline-none focus:border-primary"
        />
      </label>

      {!query && featured && (
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="mt-8 block rounded-3xl border border-border bg-card p-8 shadow-soft transition-transform hover:-translate-y-0.5"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Latest · {featured.category}
          </span>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{featured.title}</h2>
          <p className="mt-3 text-muted-foreground">{featured.description}</p>
          <p className="mt-4 text-xs text-muted-foreground">
            {featured.author ?? "ShareDrop IO Editorial Team"} · {featured.date} ·{" "}
            {featured.readMinutes} min read
          </p>
        </Link>
      )}

      {results.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-border bg-surface p-6 text-sm text-muted-foreground">
          No articles match “{query}”. Try a broader term such as “Android”, “QR” or “large files”.
        </p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug}>
              <Link
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="block h-full rounded-2xl border border-border bg-card p-5 shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {p.category}
                </span>
                <h2 className="mt-2 text-lg font-semibold">{p.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {p.date} · {p.readMinutes} min read
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12 rounded-3xl border border-border bg-surface p-8 text-center">
        <h2 className="text-xl font-bold">Skip the reading and send a file</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The transfer tool works in your browser right now — no signup.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            to="/transfer"
            className="inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-semibold text-primary-foreground"
          >
            Start Sharing
          </Link>
          <Link
            to="/rooms"
            className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-6 text-sm font-semibold"
          >
            Create a Room
          </Link>
        </div>
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        Browse by topic:{" "}
        {BLOG_CATEGORIES.map((c) => c.name).join(" · ")} — or read{" "}
        <Link to="/how-it-works" className="text-primary hover:underline">
          how ShareDrop IO works
        </Link>
        .
      </p>
    </div>
  );
}
