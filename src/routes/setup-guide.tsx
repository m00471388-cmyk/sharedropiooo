import { createFileRoute, Link } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";

export const Route = createFileRoute("/setup-guide")({
  head: () => seoMeta({ title: "Setup Guide — ShareDrop IO", description: "How to send files between two devices with a room code.", path: "/setup-guide" }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Setup Guide</h1>
      <h2 className="mt-8 text-xl font-semibold">On the sending device</h2>
      <p className="mt-2 text-muted-foreground">Open Transfer, add your files and create the share.</p>
      <h2 className="mt-8 text-xl font-semibold">On the receiving device</h2>
      <p className="mt-2 text-muted-foreground">Open the link, scan the QR code or type the room code.</p>
      <h2 className="mt-8 text-xl font-semibold">Passwords</h2>
      <p className="mt-2 text-muted-foreground">If you set a password, send it separately from the link.</p>
      <h2 className="mt-8 text-xl font-semibold">Limits</h2>
      <p className="mt-2 text-muted-foreground">Up to 10 files per room and 95 MB per file. Rooms expire after the time you choose, up to 3 days.</p>
      <p className="mt-10"><Link to="/transfer" className="font-semibold underline">Start sharing</Link></p>
    </div>
  );
}
