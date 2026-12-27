import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";


export const Route = createFileRoute("/sharedrop-ai")({
  head: () => seoMeta({ title: 'ShareDrop AI: Smart File Sharing & Transfer Tools', description: 'Optional smart features for file sharing: AI file organisation, transfer suggestions and filename cleanup. Basic transfers never require AI.', path: "/sharedrop-ai" }),
  component: Page,
});

const BLOCKS: { h2: string; p: string }[] = [
  {
    h2: "AI File Categorization",
    p: "ShareDrop AI automatically groups the files you've selected into logical categories like Photos, Videos, Documents, and Archives. This makes it easier to review large selections before you hit send.",
  },
  {
    h2: "AI Filename Cleanup",
    p: "Optionally rename cryptic filenames like 'IMG_4829.jpg' to descriptive ones like 'Summer-Vacation-Beach-01.jpg' using smart suggestions. You always get to approve the new names first.",
  },
  {
    h2: "Smart File Grouping",
    p: "Our AI can identify related files and suggest grouping them into a single transfer or a ZIP archive, making the receiving experience much cleaner for your recipient.",
  },
  {
    h2: "Smart Transfer Suggestions",
    p: "Based on your network speed and file types, ShareDrop AI can suggest the most efficient transfer method—whether it's direct P2P or a relayed room connection.",
  },
  {
    h2: "AI-Generated File Summaries",
    p: "For supported document types like PDFs or text files, ShareDrop AI can generate a brief summary so you and the recipient can verify the content without opening the file.",
  },
  {
    h2: "Privacy & Consent",
    p: "AI features are entirely optional and never mandatory. We never send your private files to an AI service without your explicit, one-time consent for that specific transfer.",
  },
];

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">Smart Sharing (ShareDrop AI)</h1>
      <p className="mt-4 text-lg text-muted-foreground">ShareDrop AI is a feature concept inside ShareDrop IO, not the official AI product of any other company, and never a requirement for basic file transfer.</p>
      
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
