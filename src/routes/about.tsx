import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbLd, seoMeta, SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    seoMeta({
      title: "About ShareDrop IO — Independent Browser File Sharing",
      description:
        "ShareDrop IO is an independent browser-based file sharing platform. Learn what it does, how it is built and how it differs from ShareDrop, PairDrop and Snapdrop.",
      path: "/about",
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "About", item: "/about" },
        ]),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
            description: SITE.description,
          }),
        },
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "About" }]} />
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">About ShareDrop IO</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        ShareDrop IO is an independent browser-based file sharing platform. It lets you move
        photos, videos, documents and text between two devices using nothing but a web browser.
      </p>

      <div className="prose-doc mt-10">
        <h2>What the platform does</h2>
        <p>
          You open the same page on two devices, connect them — by picking the device from a
          list, scanning a QR code, or joining a room code — and send files. Transfers use
          WebRTC data channels so the data travels directly between the two browsers whenever the
          network allows. When a direct path is not possible, a relay is used so the transfer
          still completes.
        </p>

        <h2>Why it exists</h2>
        <p>
          Moving a file from a phone to a laptop is still unnecessarily awkward. Cables need the
          right adapter, chat apps recompress photos, and cloud storage means uploading a whole
          file to a server before downloading it again. A browser page that both devices can open
          removes all of that.
        </p>

        <h2>Independence</h2>
        <p>
          ShareDrop IO is not affiliated with ShareDrop.io, PairDrop, Snapdrop, Apple AirDrop or
          WeTransfer. Those names appear on this site only in comparison and help content, so that
          people looking for an alternative can understand the differences. All trademarks belong
          to their respective owners.
        </p>

        <h2>How the project is run</h2>
        <ul>
          <li>Basic transfers are free and require no account.</li>
          <li>No advertising network profiles you across the web.</li>
          <li>File contents are never inspected, stored long-term or resold.</li>
          <li>
            Signalling data (the small messages that let two browsers find each other) is
            temporary and expires with the session.
          </li>
        </ul>
        <p>
          We do not publish user counts, ratings or testimonials, because we do not have verified
          figures to publish. When we do, they will be sourced.
        </p>

        <h2>Where to go next</h2>
        <ul>
          <li>
            <Link to="/how-it-works">How ShareDrop IO works</Link> — the technical walkthrough.
          </li>
          <li>
            <Link to="/security">Security</Link> — encryption, sessions and limitations.
          </li>
          <li>
            <Link to="/compatibility">Compatibility</Link> — which browsers support which features.
          </li>
          <li>
            <Link to="/contact">Contact</Link> — support, security reports and abuse.
          </li>
        </ul>
      </div>

      <div className="mt-10 rounded-2xl border border-primary/30 bg-primary/5 p-6">
        <h2 className="text-xl font-semibold">Ready to transfer a file?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          No signup, no install. Open the transfer page on both devices.
        </p>
        <Link
          to="/transfer"
          className="mt-4 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Start Sharing
        </Link>
      </div>
    </article>
  );
}
