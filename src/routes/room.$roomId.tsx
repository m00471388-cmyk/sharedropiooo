import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";
import { ShareApp } from "@/components/share/ShareApp";
import { Users, Shield, Copy, QrCode, LogOut, Trash2, Info, Lock } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/room/$roomId")({
  head: ({ params }) => seoMeta({ 
    title: `Room ${params.roomId} — ShareDrop IO`, 
    description: "Private file transfer room. Only share this link with people you trust.", 
    path: `/room/${params.roomId}` 
  }),
  component: Page,
});

function Page() {
  const { roomId } = Route.useParams();
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Room: <span className="text-primary">{roomId}</span></h1>
              <div className="mt-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="flex items-center gap-1 text-success">
                  <span className="size-1.5 rounded-full bg-success" /> Encrypted
                </span>
                <span>•</span>
                <span>3 Devices Connected</span>
              </div>
            </div>
            
            <div className="flex gap-2">
               <button onClick={copyLink} className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card hover:bg-surface transition-colors">
                 {copied ? <span className="text-[10px] font-bold text-success uppercase">Copied</span> : <Copy className="size-4" />}
               </button>
               <button className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card hover:bg-surface transition-colors">
                 <QrCode className="size-4" />
               </button>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-2 shadow-lift">
            <ShareApp />
          </div>

          <div className="mt-6 p-6 rounded-2xl border border-primary/20 bg-primary/5">
             <div className="flex items-start gap-4">
               <Shield className="size-5 text-primary shrink-0 mt-0.5" />
               <div>
                  <h4 className="font-bold text-sm">Security Notice</h4>
                  <p className="mt-2 text-sm text-primary/80 leading-relaxed">
                    This room is private. Only share this link with people you trust. 
                    Files are uploaded to secure cloud storage and are available until the room expires.
                  </p>
               </div>
             </div>
          </div>
        </div>

        <aside className="w-full lg:w-80">
          <div className="rounded-3xl border border-border bg-surface p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">Room Controls</h2>
            <div className="space-y-3">
              <button className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-sm font-medium hover:bg-surface transition-colors">
                <Users className="size-4" /> View Members
              </button>
              <button className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-sm font-medium hover:bg-surface transition-colors">
                <Lock className="size-4" /> Set Password
              </button>
              <div className="pt-2 border-t border-border mt-2 space-y-3">
                 <button className="flex w-full items-center gap-3 rounded-xl p-3 text-sm font-medium text-muted-foreground hover:bg-surface transition-colors">
                   <LogOut className="size-4" /> Leave Room
                 </button>
                 <button className="flex w-full items-center gap-3 rounded-xl p-3 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
                   <Trash2 className="size-4" /> Destroy Room
                 </button>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Activity Log</h3>
              <div className="space-y-4">
                {[
                  { user: "MacBook Pro", action: "joined", time: "2m ago" },
                  { user: "iPhone 13", action: "joined", time: "5m ago" },
                  { user: "Windows PC", action: "joined", time: "10m ago" }
                ].map((log, i) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <span className="text-surface-foreground font-medium">{log.user} <span className="text-muted-foreground font-normal">{log.action}</span></span>
                    <span className="text-[10px] text-muted-foreground font-semibold">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
