import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";
import { ShareApp } from '@/components/share/ShareApp';

export const Route = createFileRoute("/transfer")({
  head: () => seoMeta({ title: 'Transfer Files Between Devices — ShareDrop IO', description: 'Send files device to device in your browser: nearby discovery, internet rooms and QR pairing. No app, no signup.', path: "/transfer" }),
  component: Page,
});

const BLOCKS: { h2: string; p: string }[] = [{'h2': 'Multi-file and folder transfer', 'p': 'Select many files at once, or pick a whole folder on supported browsers to preserve the directory structure. The queue shows total size and a per-type breakdown before you send.'}, {'h2': 'Large-file handling', 'p': 'Transfers are chunked with backpressure control and checksum verification, so multi-gigabyte files stay reliable and interrupted transfers can resume instead of restarting.'}, {'h2': 'If a transfer is interrupted', 'p': 'You get a clear recovery panel with Retry, Reconnect and Cancel, plus connection, network and peer status, instead of a raw server error.'}];

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">Transfer Files</h1>
      <p className="mt-4 text-lg text-muted-foreground">Pick a device, drop your files and send. Nearby discovery, internet rooms and QR pairing are all in the panel below.</p>
      <div className='mt-8'><ShareApp /></div>
      <div className="prose-doc mt-8">
        {BLOCKS.map((b) => (
          <section key={b.h2}>
            <h2>{b.h2}</h2>
            <p>{b.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
