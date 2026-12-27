import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";
import { Link as LinkIcon, QrCode, Copy, Shield, AlertTriangle, ExternalLink } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/send-link")({
  head: () => seoMeta({ 
    title: 'Share Links Instantly Between Devices — ShareDrop IO', 
    description: 'Instantly share URLs and web links between your phone, tablet, and computer securely.', 
    path: "/send-link" 
  }),
  component: Page,
});

function Page() {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [isUrlValid, setIsUrlValid] = useState(true);

  const validateUrl = (input: string) => {
    setUrl(input);
    if (!input) {
      setIsUrlValid(true);
      return;
    }
    try {
      const parsed = new URL(input);
      setIsUrlValid(parsed.protocol === "http:" || parsed.protocol === "https:");
    } catch {
      setIsUrlValid(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-12 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-primary">
          <LinkIcon className="size-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Share Links Between Devices</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          The fastest way to send a URL from your phone to your computer or vice-versa.
        </p>
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="rounded-[2.5rem] border border-border bg-card p-8 sm:p-12 shadow-lift">
          <div className="space-y-6">
            <div>
              <label htmlFor="url-input" className="block text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">Enter URL</label>
              <div className="relative">
                <input
                  id="url-input"
                  type="text"
                  placeholder="https://example.com/article"
                  className={`w-full rounded-2xl border ${!isUrlValid ? 'border-destructive' : 'border-border'} bg-surface px-6 py-4 text-lg outline-none focus:border-primary transition-colors`}
                  value={url}
                  onChange={(e) => validateUrl(e.target.value)}
                />
                {url && isUrlValid && (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink className="size-5" />
                  </a>
                )}
              </div>
              {!isUrlValid && (
                <p className="mt-2 text-xs font-bold text-destructive flex items-center gap-1">
                  <AlertTriangle className="size-3" /> Please enter a valid HTTP or HTTPS URL
                </p>
              )}
            </div>

            <div>
              <label htmlFor="title-input" className="block text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">Title (Optional)</label>
              <input
                id="title-input"
                type="text"
                placeholder="My favorite article"
                className="w-full rounded-2xl border border-border bg-surface px-6 py-4 text-lg outline-none focus:border-primary transition-colors"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="pt-4 grid gap-3 sm:grid-cols-2">
              <button 
                disabled={!url || !isUrlValid}
                className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-brand text-base font-bold text-primary-foreground shadow-glow disabled:opacity-50 transition-all hover:opacity-90"
              >
                Share Link
              </button>
              <button 
                disabled={!url || !isUrlValid}
                className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-border bg-surface text-base font-bold hover:bg-card disabled:opacity-50 transition-all"
              >
                <QrCode className="size-5" /> Generate QR
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-border bg-surface p-8">
           <div className="flex items-start gap-4">
             <Shield className="size-6 text-primary shrink-0" />
             <div>
                <h3 className="text-xl font-bold">Safety and Security</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  We validate all URLs to prevent malicious schemes. Only standard HTTP and HTTPS links are allowed for sharing to protect your devices from script injection and unsafe URI schemes.
                </p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
