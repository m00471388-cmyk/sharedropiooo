import { Link } from "@tanstack/react-router";
import type { SeoPage } from "@/content/seo-pages";
import { ShareApp } from "@/components/share/ShareApp";
import { Breadcrumbs } from "./Breadcrumbs";

export function SeoPageView({ 
  page, 
  parent 
}: { 
  page: SeoPage; 
  parent?: { label: string; to: string } 
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={parent ? [parent, { label: page.h1 }] : [{ label: page.h1 }]} />
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{page.kicker}</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{page.h1}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{page.intro}</p>

      <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-5">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-primary">Short answer</h2>
        <p className="mt-2 text-surface-foreground">{page.quickAnswer}</p>
      </div>

      <div className="prose-doc mt-10">
        <h2 id="step-by-step" className="scroll-mt-24">Step-by-step</h2>
        <ol>
          {page.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        {page.sections.map((sec) => {
          const id = sec.h2.toLowerCase().replace(/[^\w]+/g, '-');
          return (
            <section key={sec.h2} id={id} className="scroll-mt-24">
              <h2>{sec.h2}</h2>
              {sec.body?.map((b, i) => <p key={i}>{b}</p>)}
              {sec.list ? (
                <ul>
                  {sec.list.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}
      </div>

      <div className="mt-12">
        <h2 className="mb-4 text-2xl font-bold">Try it now</h2>
        <ShareApp compact />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">FAQ</h2>
        <dl className="mt-4 space-y-4">
          {page.faq.map((f) => (
            <div key={f.q} className="rounded-2xl border border-border bg-card p-5">
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Related</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {page.related.map((r) => (
            <li key={r.to}>
              <Link
                to={r.to}
                className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-primary/50 hover:text-primary"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}