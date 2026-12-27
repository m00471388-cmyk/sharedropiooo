import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbLd, seoMeta } from "@/lib/site";

export const Route = createFileRoute("/cookies")({
  head: () =>
    seoMeta({
      title: "Cookies & Local Storage — ShareDrop IO",
      description:
        "Exactly what ShareDrop IO stores in your browser: cookies, localStorage, IndexedDB and PWA caches, why each exists and how to clear them.",
      path: "/cookies",
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Cookies", item: "/cookies" },
        ]),
      ],
    }),
  component: CookiesPage,
});

const ROWS = [
  {
    name: "Theme preference",
    tech: "localStorage",
    purpose: "Remembers light or dark mode between visits.",
    life: "Until you clear site data",
  },
  {
    name: "Language preference",
    tech: "localStorage",
    purpose: "Remembers the interface language you picked.",
    life: "Until you clear site data",
  },
  {
    name: "Device name",
    tech: "localStorage",
    purpose: "Keeps the name shown to other devices consistent between sessions.",
    life: "Until you clear site data",
  },
  {
    name: "Session / room state",
    tech: "sessionStorage",
    purpose: "Holds the current room code and connection state while the tab is open.",
    life: "Cleared when the tab closes",
  },
  {
    name: "Authentication session",
    tech: "localStorage (admin only)",
    purpose: "Keeps an administrator signed in to the dashboard.",
    life: "Until sign-out or expiry",
  },
  {
    name: "App shell cache",
    tech: "Cache Storage (PWA)",
    purpose: "Stores the interface files so the installed app opens quickly.",
    life: "Until the app is uninstalled or caches cleared",
  },
];

function CookiesPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Cookies" }]} />
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Cookies and local storage</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        ShareDrop IO uses very little browser storage, but it is not zero — claiming otherwise
        would be untrue. Here is everything it writes and why.
      </p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[620px] border-collapse text-sm">
          <thead>
            <tr className="bg-surface/60 text-left">
              <th scope="col" className="p-3">
                What
              </th>
              <th scope="col" className="p-3">
                Technology
              </th>
              <th scope="col" className="p-3">
                Purpose
              </th>
              <th scope="col" className="p-3">
                Lifetime
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.name} className="border-t border-border">
                <th scope="row" className="p-3 text-left font-medium">
                  {r.name}
                </th>
                <td className="p-3 text-muted-foreground">{r.tech}</td>
                <td className="p-3 text-muted-foreground">{r.purpose}</td>
                <td className="p-3 text-muted-foreground">{r.life}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-doc mt-10">
        <h2>Advertising and tracking</h2>
        <p>
          There are no advertising cookies, no cross-site trackers and no social media pixels on
          this site. Nothing here follows you to other websites.
        </p>

        <h2>Analytics</h2>
        <p>
          If privacy-friendly analytics is enabled, it counts page views and product events such as
          "transfer started" without profiling individuals. It never records file names, file
          contents, room contents or message text. When analytics is not configured, no analytics
          storage is written at all.
        </p>

        <h2>IndexedDB</h2>
        <p>
          IndexedDB may be used as temporary scratch space while a large incoming file is being
          assembled from chunks. The entry is removed once the file is saved or the transfer is
          cancelled. It is a local buffer on your own device, not a server upload.
        </p>

        <h2>Third parties</h2>
        <p>
          Relay (TURN) servers may see encrypted traffic in order to forward it when a direct
          connection is impossible, but they do not set cookies in your browser. Any hosting or
          error-monitoring provider we use is listed in the{" "}
          <Link to="/privacy">privacy policy</Link>.
        </p>

        <h2>How to clear everything</h2>
        <ul>
          <li>
            <strong>Chrome / Edge</strong> — padlock icon in the address bar, Cookies and site
            data, Manage on-device site data, Delete.
          </li>
          <li>
            <strong>Firefox</strong> — Settings, Privacy &amp; Security, Cookies and Site Data,
            Manage Data.
          </li>
          <li>
            <strong>Safari</strong> — Settings, Privacy, Manage Website Data.
          </li>
          <li>
            <strong>Installed app</strong> — uninstall the app to remove the cached shell.
          </li>
        </ul>
        <p>
          Clearing storage does not delete any files you already received; those are ordinary
          downloads in your device's file system.
        </p>

        <h2>Related</h2>
        <ul>
          <li>
            <Link to="/privacy">Privacy policy</Link>
          </li>
          <li>
            <Link to="/security">Security</Link>
          </li>
          <li>
            <Link to="/terms">Terms of use</Link>
          </li>
        </ul>
      </div>
    </article>
  );
}
