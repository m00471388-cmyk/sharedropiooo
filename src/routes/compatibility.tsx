import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbLd, faqLd, seoMeta } from "@/lib/site";

const FAQ = [
  {
    q: "Do both devices need the same browser?",
    a: "No. A Chrome laptop can send to a Safari iPhone. Both browsers need to support WebRTC data channels, which all current versions do.",
  },
  {
    q: "Why can't I pick a folder on my phone?",
    a: "Folder selection uses the File System Access API, which mobile browsers do not implement. Select multiple files instead, or zip the folder first.",
  },
  {
    q: "Does it work on iOS Safari?",
    a: "Yes for sending and receiving files. iOS handles downloads through the Files app and may ask where to save each file.",
  },
  {
    q: "Does it work without internet on the same Wi-Fi?",
    a: "No. A small signalling connection over the internet is needed for the two browsers to find each other, even when the file itself travels locally.",
  },
];

type Level = "yes" | "partial" | "browser" | "no";

const LEGEND: Record<Level, { label: string; cls: string }> = {
  yes: { label: "Supported", cls: "bg-primary/10 text-primary" },
  partial: { label: "Limited", cls: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  browser: { label: "Browser dependent", cls: "bg-muted text-muted-foreground" },
  no: { label: "Not supported", cls: "bg-destructive/10 text-destructive" },
};

const FEATURES = [
  "File transfer",
  "Multiple files",
  "Large files",
  "Folder selection",
  "QR generation",
  "QR camera scan",
  "Rooms",
  "Install as app (PWA)",
] as const;

const MATRIX: { platform: string; note: string; values: Level[] }[] = [
  {
    platform: "Chrome / Edge (Windows, macOS, Linux)",
    note: "The most complete experience, including folder selection.",
    values: ["yes", "yes", "yes", "yes", "yes", "yes", "yes", "yes"],
  },
  {
    platform: "Firefox (desktop)",
    note: "Everything except directory picking works normally.",
    values: ["yes", "yes", "yes", "no", "yes", "yes", "yes", "partial"],
  },
  {
    platform: "Safari (macOS)",
    note: "Transfers work; folder selection and install support are limited.",
    values: ["yes", "yes", "partial", "no", "yes", "yes", "yes", "partial"],
  },
  {
    platform: "Chrome (Android)",
    note: "Full mobile experience with camera QR scanning.",
    values: ["yes", "yes", "yes", "no", "yes", "yes", "yes", "yes"],
  },
  {
    platform: "Safari (iPhone / iPad)",
    note: "Downloads route through the Files app; keep the tab in the foreground.",
    values: ["yes", "yes", "partial", "no", "yes", "yes", "yes", "partial"],
  },
  {
    platform: "Samsung Internet / other Chromium mobile",
    note: "Behaves like Chrome on Android in current versions.",
    values: ["yes", "yes", "yes", "no", "yes", "browser", "yes", "browser"],
  },
  {
    platform: "In-app browsers (Instagram, Facebook, some email apps)",
    note: "Camera and download behaviour are unreliable. Open in the real browser.",
    values: ["partial", "partial", "no", "no", "yes", "no", "partial", "no"],
  },
];

export const Route = createFileRoute("/compatibility")({
  head: () =>
    seoMeta({
      title: "Browser & Device Compatibility — ShareDrop IO",
      description:
        "Which browsers and devices support ShareDrop IO file transfer, QR scanning, folder selection, rooms and PWA install. Honest, feature-by-feature matrix.",
      path: "/compatibility",
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Compatibility", item: "/compatibility" },
        ]),
        faqLd(FAQ),
      ],
    }),
  component: CompatibilityPage,
});

function CompatibilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Compatibility" }]} />
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
        ShareDrop IO Browser and Device Compatibility
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        ShareDrop IO runs in the browser, so support depends on the browser rather than the
        operating system. Core transfer works everywhere modern WebRTC does. Extras such as folder
        selection and app install vary — this table says exactly where.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {(Object.keys(LEGEND) as Level[]).map((k) => (
          <span
            key={k}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${LEGEND[k].cls}`}
          >
            {LEGEND[k].label}
          </span>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[820px] border-collapse text-sm">
          <caption className="sr-only">
            Feature support by browser and platform in ShareDrop IO
          </caption>
          <thead>
            <tr className="bg-surface/60 text-left">
              <th scope="col" className="p-3 font-semibold">
                Platform
              </th>
              {FEATURES.map((f) => (
                <th key={f} scope="col" className="p-3 text-xs font-semibold">
                  {f}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MATRIX.map((row) => (
              <tr key={row.platform} className="border-t border-border align-top">
                <th scope="row" className="p-3 text-left font-medium">
                  {row.platform}
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    {row.note}
                  </span>
                </th>
                {row.values.map((v, i) => (
                  <td key={i} className="p-3">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${LEGEND[v].cls}`}
                    >
                      {LEGEND[v].label}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-doc mt-12 max-w-3xl">
        <h2>Operating system notes</h2>
        <ul>
          <li>
            <strong>Windows 10/11</strong> — no special setup. Downloads land in the Downloads
            folder unless the browser asks each time.
          </li>
          <li>
            <strong>macOS</strong> — Chrome and Safari both work; Chrome adds folder selection.
          </li>
          <li>
            <strong>Linux</strong> — Chromium and Firefox both work. Some distributions block UDP
            on strict firewalls, which forces a relay connection.
          </li>
          <li>
            <strong>Android</strong> — keep the browser tab in the foreground during a large
            transfer; background tabs get suspended by the system.
          </li>
          <li>
            <strong>iOS and iPadOS</strong> — all browsers use the WebKit engine, so behaviour is
            the same in Safari, Chrome and Firefox on those devices.
          </li>
        </ul>

        <h2>Network requirements</h2>
        <p>
          A direct browser-to-browser path needs UDP to be reachable. On guest Wi-Fi, hotel
          networks and corporate firewalls that is often blocked, and the transfer falls back to a
          relay — slower, but it still works. If nothing connects at all, see{" "}
          <Link to="/troubleshooting">troubleshooting</Link>.
        </p>

        <h2>Frequently asked</h2>
        <dl>
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt>
                <strong>{f.q}</strong>
              </dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10 rounded-2xl border border-primary/30 bg-primary/5 p-6">
        <h2 className="text-xl font-semibold">Check it on your own devices</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The quickest compatibility test is a real transfer — it takes about ten seconds.
        </p>
        <Link
          to="/transfer"
          className="mt-4 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Start Sharing
        </Link>
      </div>
    </div>
  );
}
