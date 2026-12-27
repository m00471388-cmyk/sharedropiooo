import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "Page not found — ShareDrop IO" },
      {
        name: "description",
        content: "The page you were looking for does not exist on ShareDrop IO.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: NotFoundPage,
});

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/transfer", label: "Transfer files" },
  { to: "/rooms", label: "Rooms" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/troubleshooting", label: "Troubleshooting" },
  { to: "/contact", label: "Contact" },
] as const;

function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-4 py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Error 404</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">This page doesn't exist</h1>
      <p className="mt-4 text-muted-foreground">
        The link may be mistyped, or it may have pointed at a temporary room or share that has
        since expired. Temporary links are meant to stop working — that part is by design.
      </p>
      <Link
        to="/transfer"
        className="mt-6 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        Start Sharing
      </Link>
      <h2 className="mt-10 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        Popular pages
      </h2>
      <ul className="mt-3 grid w-full gap-2 sm:grid-cols-2">
        {LINKS.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="block rounded-xl border border-border bg-card px-4 py-3 text-sm transition-colors hover:border-primary/50"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
