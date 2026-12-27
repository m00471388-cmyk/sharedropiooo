import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BLOG_MAP, categorySlug, relatedPosts, type BlogPost } from "@/content/blog";
import { breadcrumbLd, faqLd, seoMeta, SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_MAP[params.slug];
    if (!post) throw notFound();
    return post;
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Article unavailable — ShareDrop IO" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      ...seoMeta({
        title: loaderData.metaTitle,
        description: loaderData.description,
        path: `/blog/${params.slug}`,
        type: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.title,
            description: loaderData.description,
            datePublished: loaderData.date,
            dateModified: loaderData.updatedDate || loaderData.date,
            image: loaderData.featuredImage || `${SITE.url}/og-blog.png`,
            author: { "@type": "Person", name: loaderData.author || "ShareDrop IO Team" },
            publisher: { 
              "@type": "Organization", 
              name: SITE.name, 
              logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` } 
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${SITE.url}/blog/${params.slug}`
            },
            inLanguage: loaderData.language || "en-US"
          }),
        },
        faqLd(loaderData.faq),
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
          { name: loaderData.title, item: `/blog/${params.slug}` },
        ]),
      ],
      links: [
        { rel: "canonical", href: loaderData.canonical || `${SITE.url}/blog/${params.slug}` }
      ]
    };
  },
  component: Post,
});

function Post() {
  const post = Route.useLoaderData() as BlogPost;
  return (
    <article className="mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
      
      <div className="mt-8 mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">{post.category}</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-5xl lg:text-6xl tracking-tight">{post.title}</h1>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
           <span className="font-semibold text-foreground">{post.author || "ShareDrop IO Team"}</span>
           <span>•</span>
           <time dateTime={post.date}>Published: {post.date}</time>
           {post.updatedDate && (
             <>
               <span>•</span>
               <time dateTime={post.updatedDate}>Updated: {post.updatedDate}</time>
             </>
           )}
           <span>•</span>
           <span>{post.readMinutes} min read</span>
        </div>
      </div>

      {post.featuredImage && (
        <div className="mb-12 aspect-[21/9] w-full overflow-hidden rounded-[2.5rem] border border-border shadow-lift">
          <img src={post.featuredImage} alt={post.title} className="h-full w-full object-cover" />
        </div>
      )}

      <div className="grid gap-12 lg:grid-cols-[1fr_250px]">
        <div>
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 mb-10">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">Short answer</h2>
            <p className="text-lg leading-relaxed">{post.shortAnswer}</p>
          </div>

          <div className="prose-doc">
            <div className="rounded-2xl border border-border bg-surface p-6 mb-10 lg:hidden">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Table of Contents</h3>
              <nav className="flex flex-col gap-2">
                {post.sections.map(s => (
                  <a key={s.h2} href={`#${s.h2.toLowerCase().replace(/[^\w]+/g, '-')}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {s.h2}
                  </a>
                ))}
              </nav>
            </div>

            {post.sections.map((s) => {
              const id = s.h2.toLowerCase().replace(/[^\w]+/g, '-');
              return (
                <section key={s.h2} id={id} className="scroll-mt-24">
                  <h2>{s.h2}</h2>
                  {s.body?.map((b, i) => (
                    <p key={i}>{b}</p>
                  ))}
                  {s.list ? (
                    <ul>
                      {s.list.map((l, i) => (
                        <li key={i}>{l}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              );
            })}
          </div>

          <section className="mt-16 pt-12 border-t border-border">
            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
            <dl className="grid gap-6 sm:grid-cols-2">
              {post.faq.map((f) => (
                <div key={f.q} className="rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-lift transition-shadow">
                  <dt className="font-bold text-lg mb-2">{f.q}</dt>
                  <dd className="text-sm text-muted-foreground leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-20 rounded-[3rem] bg-brand p-8 sm:p-12 text-primary-foreground text-center shadow-glow">
             <h2 className="text-3xl font-bold mb-4">Ready to transfer your files?</h2>
             <p className="text-lg opacity-90 mb-8 max-w-lg mx-auto">Experience fast, private, browser-to-browser sharing with no signup required.</p>
             <Link to="/" className="inline-flex min-h-14 items-center rounded-full bg-white px-10 text-base font-bold text-brand shadow-xl transition-transform hover:scale-105">
                Start Sharing Now
             </Link>
          </section>
          <section className="mt-20 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {relatedPosts(post, 4).map((related) => (
                <Link
                  key={related.slug}
                  to="/blog/$slug"
                  params={{ slug: related.slug }}
                  className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lift transition-all"
                >
                  {related.featuredImage && (
                    <div className="aspect-video w-full overflow-hidden">
                      <img src={related.featuredImage} alt={related.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{related.category}</span>
                    <h3 className="mt-2 font-bold group-hover:text-primary transition-colors line-clamp-2">{related.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <Link
                to="/blog/category/$category"
                params={{ category: categorySlug(post.category) }}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold hover:border-primary/50"
              >
                More in {post.category}
              </Link>
              {(post.tags ?? []).map((t) => (
                <span key={t} className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                  #{t}
                </span>
              ))}
            </div>
          </section>

        </div>

        <aside className="hidden lg:block">
           <div className="sticky top-24 space-y-10">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Table of Contents</h3>
                <nav className="flex flex-col gap-2">
                  {post.sections.map(s => (
                    <a key={s.h2} href={`#${s.h2.toLowerCase().replace(/[^\w]+/g, '-')}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {s.h2}
                    </a>
                  ))}
                </nav>
              </div>
              
              <div className="rounded-2xl border border-border bg-surface p-5">
                 <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Categories</h3>
                 <div className="flex flex-wrap gap-2">
                    {['Guides', 'Technology', 'Comparisons', 'Security'].map(c => (
                      <span key={c} className="px-3 py-1 rounded-full bg-card border border-border text-[10px] font-bold uppercase tracking-wider">
                        {c}
                      </span>
                    ))}
                 </div>
              </div>

              {post.tags && (
                <div className="rounded-2xl border border-border bg-surface p-5">
                   <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Tags</h3>
                   <div className="flex flex-wrap gap-2">
                      {post.tags.map(t => (
                        <span key={t} className="text-xs text-muted-foreground hover:text-primary cursor-default">
                          #{t}
                        </span>
                      ))}
                   </div>
                </div>
              )}
           </div>
        </aside>
      </div>
    </article>
  );
}

