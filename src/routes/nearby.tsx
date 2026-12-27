import { createFileRoute } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";
import { ShareApp } from '@/components/share/ShareApp';
import { Wifi, Info, Zap, Shield, Smartphone, Laptop, Monitor } from "lucide-react";

export const Route = createFileRoute("/nearby")({
  head: () => seoMeta({ 
    title: 'Nearby File Transfer Over Wi-Fi — ShareDrop IO', 
    description: 'Find compatible devices on the same network and transfer files directly through your browser.', 
    path: "/nearby" 
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-primary">
          <Wifi className="size-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Nearby File Transfer</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Find compatible devices on the same network and transfer files directly through your browser.
        </p>
      </div>

      <div className="mx-auto max-w-5xl">
        <ShareApp />
      </div>

      <div className="mt-20 grid gap-8 sm:grid-cols-3">
        {[
          {
            title: "Private by Design",
            desc: "Transfers happen directly between devices. Your data doesn't sit on a server.",
            icon: Shield
          },
          {
            title: "Fast Local Speeds",
            desc: "Uses your local Wi-Fi bandwidth for the fastest possible transfers without data usage.",
            icon: Zap
          },
          {
            title: "Cross-Device",
            desc: "Compatible with any device running a modern browser — phone, tablet, or PC.",
            icon: Smartphone
          }
        ].map((item) => (
          <div key={item.title} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
            <item.icon className="mb-4 size-6 text-primary" />
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="prose-doc mt-20 rounded-3xl border border-border bg-surface p-8 sm:p-12">
        <h2 className="text-2xl font-bold mb-6">How Discovery Works</h2>
        <p>
          Devices with ShareDrop IO open on the same local network (Wi-Fi or LAN) appear in your device list automatically. 
          The application uses secure signaling to establish a peer-to-peer connection between devices.
        </p>
        
        <h3 className="text-xl font-semibold mt-8 mb-4">Network Requirements</h3>
        <p>
          For nearby mode to work correctly, both devices must:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4 text-muted-foreground">
          <li>Be connected to the same Wi-Fi network or LAN</li>
          <li>Have a modern browser with WebRTC support</li>
          <li>Have the ShareDrop IO page active</li>
        </ul>

        <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6">
          <div className="flex items-start gap-4">
             <Info className="size-5 text-primary shrink-0 mt-0.5" />
             <div>
               <h4 className="font-bold text-primary">Troubleshooting Discovery</h4>
               <p className="mt-1 text-sm text-primary/80 leading-relaxed">
                 Public Wi-Fi (hotels, cafes) often use "Client Isolation" which prevents devices from seeing each other. 
                 If you can't find a device nearby, try using <a href="/rooms" className="underline font-semibold">Internet Rooms</a> instead.
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
