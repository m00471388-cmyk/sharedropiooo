import { createFileRoute, Link } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";

export const Route = createFileRoute("/how-it-works")({
  head: () => seoMeta({ title: "How It Works — ShareDrop IO", description: "How files are uploaded, shared with a room code and expired.", path: "/how-it-works" }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">How It Works</h1>
      <h2 className="mt-8 text-xl font-semibold">1. Create a share</h2>
      <p className="mt-2 text-muted-foreground">Choose files, an expiry time and an optional password.</p>
      <h2 className="mt-8 text-xl font-semibold">2. Share the code</h2>
      <p className="mt-2 text-muted-foreground">Send the room code, link or QR code to the recipient.</p>
      <h2 className="mt-8 text-xl font-semibold">3. Download</h2>
      <p className="mt-2 text-muted-foreground">The recipient opens the link and downloads the files.</p>
      <h2 className="mt-8 text-xl font-semibold">Where files go</h2>
      <p className="mt-2 text-muted-foreground">Files are uploaded over HTTPS to Cloudflare storage. This is not a direct device-to-device or end-to-end encrypted transfer.</p>
      <h2 className="mt-8 text-xl font-semibold">Limits</h2>
      <p className="mt-2 text-muted-foreground">Up to 10 files per room and 95 MB per file. Rooms expire after the time you choose, up to 3 days.</p>
      <p className="mt-10"><Link to="/transfer" className="font-semibold underline">Start sharing</Link></p>
    </div>
  );
}
