import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";
import { Link, Clipboard, QrCode, Share2, Shield, Info, Smartphone, Laptop, Monitor } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/send-text")({
  head: () => seoMeta({ 
    title: 'Share Text & Notes Between Devices — ShareDrop IO', 
    description: 'Instantly share text, URLs, and code snippets between your devices securely without an account.', 
    path: "/send-text" 
  }),
  component: Page,
});

function Page() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [expiration, setExpiration] = useState("1h");

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-12 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-primary">
          <Smartphone className="size-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Share Text Instantly</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Transfer notes, links, and code snippets between your phone and computer without sending an email to yourself.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-lift">
            <textarea
              className="w-full min-h-[300px] rounded-2xl border border-border bg-surface p-6 text-base outline-none focus:border-primary transition-colors resize-none font-mono"
              placeholder="Paste or type text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            
            <div className="mt-6 flex flex-wrap gap-3">
              <button 
                onClick={handleCopy}
                disabled={!text}
                className="flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow disabled:opacity-50 transition-opacity"
              >
                <Clipboard className="size-4" /> {copied ? "Copied!" : "Copy Text"}
              </button>
              <button 
                disabled={!text}
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-surface disabled:opacity-50"
              >
                <QrCode className="size-4" /> Generate QR
              </button>
              <button 
                disabled={!text}
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold hover:bg-surface disabled:opacity-50"
              >
                <Share2 className="size-4" /> Send to Device
              </button>
            </div>
          </div>
          
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <div className="flex items-start gap-4">
              <Shield className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">Privacy Guaranteed</h4>
                <p className="mt-2 text-sm text-primary/80 leading-relaxed">
                  Your text is encrypted locally. We do not store your shared snippets permanently unless you explicitly create a persistent link.
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-border bg-surface p-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Auto Expiration</label>
                <select 
                  value={expiration}
                  onChange={(e) => setExpiration(e.target.value)}
                  className="w-full rounded-xl border border-border bg-card px-3 py-2 text-sm outline-none focus:border-primary"
                >
                  <option value="1h">1 Hour</option>
                  <option value="6h">6 Hours</option>
                  <option value="24h">24 Hours</option>
                  <option value="never">Never (Persistent)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Compatible Devices</h3>
            <div className="space-y-4">
               {[
                 { name: "My iPhone", icon: Smartphone },
                 { name: "Work Laptop", icon: Laptop },
                 { name: "Desktop PC", icon: Monitor }
               ].map((d) => (
                 <div key={d.name} className="flex items-center gap-3">
                   <div className="size-8 rounded-lg bg-surface flex items-center justify-center border border-border">
                     <d.icon className="size-4 text-muted-foreground" />
                   </div>
                   <span className="text-sm font-medium">{d.name}</span>
                   <span className="ml-auto size-2 rounded-full bg-success" />
                 </div>
               ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
