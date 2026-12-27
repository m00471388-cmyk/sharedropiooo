import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbLd, seoMeta } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";


export const Route = createFileRoute("/privacy")({
  head: () => seoMeta({ 
    title: 'Privacy — ShareDrop IO', 
    description: 'What happens to your files, what the signalling server sees, how relays work and what is logged.', 
    path: "/privacy",
    scripts: [
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: "Privacy", item: "/privacy" },
      ]),
    ]
  }),
  component: Page,
});

const BLOCKS: { h2: string; p: string }[] = [
  {
    h2: "Information We Collect",
    p: "We do not require an account or any personally identifiable information (PII) to use ShareDrop IO. We only collect the technical data necessary to facilitate the file transfer between your devices.",
  },
  {
    h2: "Technical Logs & IP Information",
    p: "Our signaling servers process short-lived connection metadata, including public IP addresses, to help your browsers find each other. This information is used solely for the duration of the signaling process and for operational abuse prevention (such as rate limiting). We do not create permanent profiles based on this data.",
  },
  {
    h2: "Cookies & Analytics",
    p: "We use a minimal number of essential cookies or local storage items to remember your settings (like dark mode or language preference). We may use privacy-conscious analytics tools to understand aggregate site usage without tracking individual users.",
  },
  {
    h2: "Room & Transfer Metadata",
    p: "When you use a Room, the Room ID and any optional password are used to group your devices. Transfer metadata—such as filename, size, and type—is only visible to the browsers involved in the transfer and is not collected by our servers.",
  },
  {
    h2: "Direct Transfers & Encryption",
    p: "Files are transferred directly between compatible devices whenever the network allows it. In this peer-to-peer mode, the file bytes are encrypted and never stored on or uploaded to our servers.",
  },
  {
    h2: "Relay (TURN) Servers",
    p: "If a direct P2P path is blocked, an encrypted stream may be routed through a TURN relay. The relay server facilitates the data flow without storing it. You should be aware that in this mode, data passes through our network infrastructure, though it remains encrypted end-to-end.",
  },
  {
    h2: "Data Retention & Deletion",
    p: "Signaling data is discarded immediately after the handshake is complete. Local transfer history is stored only in your browser's local storage and can be deleted by you at any time.",
  },
  {
    h2: "Third-Party Services",
    p: "We may use third-party providers for basic infrastructure (like hosting and DNS). These providers do not have access to your file transfers. We do not sell your data to third parties.",
  },
  {
    h2: "Contact Information",
    p: "If you have questions about our privacy practices, you can reach out to us at privacy@sharedrop-io.online.",
  },
];

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Privacy" }]} />
      <h1 className="text-3xl font-bold sm:text-4xl">Privacy</h1>
      <p className="mt-4 text-lg text-muted-foreground">A plain description of what happens to your data, without absolute claims we cannot guarantee.</p>
      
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
