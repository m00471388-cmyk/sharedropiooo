import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BLOG_CATEGORIES, postsInCategory, type BlogPost } from "@/content/blog";
import { breadcrumbLd, seoMeta } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";


const INTROS: Record<string, string> = {
  guides: "Step-by-step walkthroughs for moving files between phones, tablets and computers.",
  comparisons:
    "Honest, factual comparisons of browser file sharing tools and the alternatives people search for.",
  android: "Android-specific transfer guides: photos, 4K video and documents to and from a PC.",
  iphone: "iPhone and iPad transfer guides, including the Windows and Android combinations Apple leaves out.",
  webrtc: "How the underlying technology works: WebRTC data channels, signalling, STUN, TURN and QR pairing.",
  privacy: "What browser file sharing does and does not expose, and how to keep transfers private.",
  security: "Encryption, room security, token expiry and the limits worth understanding.",
  "file-transfer": "General file transfer topics: documents, PDFs, archives and large media.",
  productivity: "Small workflow wins for people who move files between devices all day.",
};

export const Route = createFileRoute("/blog/category/$category")({
  loader: ({ params }) => {
    const cat = BLOG_CATEGORIES.find((c) => c.slug === params.category);
    if (!cat) throw notFound();
    return { cat, posts: postsInCategory(cat.slug) };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Category unavailable — ShareDrop IO" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const name = loaderData.cat.name;
    return seoMeta({
      title: `${name} Articles — ShareDrop IO Blog`,
      description:
        INTROS[params.category] ??
        `Articles about ${name.toLowerCase()} from the ShareDrop IO editorial team.`,
      path: `/blog/category/${params.category}`,
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
          { name, item: `/blog/category/${params.category}` },
        ]),
      ],
    });
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { cat, posts } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: cat.name }]} />
      <h1 className="text-3xl font-bold sm:text-4xl">{cat.name}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {INTROS[cat.slug] ?? `Everything we have published about ${cat.name.toLowerCase()}.`}
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {(posts as BlogPost[]).map((p) => (
          <li key={p.slug}>
            <Link
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="block h-full rounded-2xl border border-border bg-card p-5 shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                {p.date} · {p.readMinutes} min read
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap gap-2">
        {BLOG_CATEGORIES.filter((c) => c.slug !== cat.slug).map((c) => (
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

      <div className="mt-10 rounded-3xl border border-border bg-surface p-6 text-center">
        <p className="font-semibold">Ready to move a file right now?</p>
        <Link
          to="/transfer"
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-brand px-6 text-sm font-semibold text-primary-foreground"
        >
          Start Sharing
        </Link>
      </div>
    </div>
  );
}
