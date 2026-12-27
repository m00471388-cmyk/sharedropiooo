import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";
import { HelpCircle, ChevronRight } from "lucide-react";
import { breadcrumbLd, faqLd } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/faq")({
  head: () => seoMeta({ 
    title: 'FAQ — ShareDrop IO', 
    description: 'Frequently asked questions about ShareDrop IO file sharing, privacy, and technical requirements.', 
    path: "/faq",
    scripts: [
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: "FAQ", item: "/faq" },
      ]),
      faqLd(FAQS)
    ]
  }),
  component: Page,
});

const FAQS = [
  {
    q: "What is ShareDrop IO?",
    a: "Files are uploaded over HTTPS to Cloudflare storage and removed after the room expires. Rooms allow 10 files of up to 95 MB each."
  },
  {
    q: "Is ShareDrop IO free?",
    a: "Yes, the core file-sharing features of ShareDrop IO are completely free to use."
  },
  {
    q: "Do I need an app or account?",
    a: "No. You don't need to install any apps or create an account. It works entirely in your web browser."
  },
  {
    q: "Can I transfer files from Phone to PC and vice versa?",
    a: "Yes! You can transfer files in both directions between phones, computers, and tablets. It works across Windows, Mac, Android, and iOS."
  },
  {
    q: "How are files transferred?",
    a: "Files are uploaded over HTTPS to Cloudflare storage and removed after the room expires. Rooms allow 10 files of up to 95 MB each."
  },
  {
    q: "Are files stored on the server?",
    a: "Files are uploaded over HTTPS to Cloudflare storage and removed after the room expires. Rooms allow 10 files of up to 95 MB each."
  },
  {
    q: "Does it work over the internet?",
    a: "Yes. While it is fastest on the same Wi-Fi, you can use temporary Rooms or QR codes to connect devices across different networks over the internet."
  },
  {
    q: "Can I send large files or folders?",
    a: "Yes. ShareDrop IO supports multi-gigabyte file transfers and entire folder structures on compatible browsers."
  },
  {
    q: "What happens when a room expires?",
    a: "Once you close a room or it times out, the signaling link is destroyed. You'll need to create a new room or re-connect devices to start a new transfer."
  },
  {
    q: "What is a TURN server?",
    a: "Files are uploaded over HTTPS to Cloudflare storage and removed after the room expires. Rooms allow 10 files of up to 95 MB each."
  }
];

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <div className="mb-12 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-primary">
          <HelpCircle className="size-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Frequently Asked Questions</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find answers to common questions about ShareDrop IO.
        </p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <details key={i} className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all open:shadow-lift">
            <summary className="flex cursor-pointer items-center justify-between font-bold list-none">
              {faq.q}
              <ChevronRight className="size-5 text-muted-foreground transition-transform group-open:rotate-90" />
            </summary>
            <div className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {faq.a}
            </div>
          </details>
        ))}
      </div>

      <div className="mt-16 rounded-3xl bg-surface p-8 text-center border border-border">
        <h2 className="text-2xl font-bold">Still have questions?</h2>
        <p className="mt-2 text-muted-foreground">We're here to help you get the most out of ShareDrop IO.</p>
        <div className="mt-6">
           <a href="mailto:support@sharedrop-io.online" className="inline-flex min-h-12 items-center rounded-full bg-brand px-8 text-sm font-semibold text-primary-foreground shadow-glow">
             Contact Support
           </a>
        </div>
      </div>
    </div>
  );
}
