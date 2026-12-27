import { createFileRoute, Link } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";

export const Route = createFileRoute("/send-large-files")({
  head: () => seoMeta({ title: "Send Large Files — ShareDrop IO", description: "Send files up to 95 MB each, 10 per room, without an account.", path: "/send-large-files" }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Send Large Files</h1>
      <h2 className="mt-8 text-xl font-semibold">Limits</h2>
      <p className="mt-2 text-muted-foreground">Up to 10 files per room and 95 MB per file. Rooms expire after the time you choose, up to 3 days.</p>
      <h2 className="mt-8 text-xl font-semibold">Bigger files</h2>
      <p className="mt-2 text-muted-foreground">Split a larger file into parts with a ZIP tool before uploading.</p>
      <h2 className="mt-8 text-xl font-semibold">Where files go</h2>
      <p className="mt-2 text-muted-foreground">Files are uploaded over HTTPS to Cloudflare storage. This is not a direct device-to-device or end-to-end encrypted transfer.</p>
      <p className="mt-10"><Link to="/transfer" className="font-semibold underline">Start sharing</Link></p>
    </div>
  );
}
