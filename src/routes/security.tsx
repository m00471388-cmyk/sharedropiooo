import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbLd, seoMeta } from "@/lib/site";
import { Shield, Lock, Server, Globe, Zap, Info, ShieldCheck, Fingerprint } from "lucide-react";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";


export const Route = createFileRoute("/security")({
  head: () => seoMeta({ 
    title: 'Security & Privacy Architecture — ShareDrop IO', 
    description: 'Learn how ShareDrop IO handles end-to-end encryption, signaling, and peer-to-peer file transfers securely.', 
    path: "/security",
    scripts: [
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: "Security", item: "/security" },
      ]),
    ]
  }),
  component: Page,
});

function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Security" }]} />
      <div className="mb-12 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-primary">
          <Shield className="size-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Security by Design</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Your privacy is our priority. ShareDrop IO is built with a security-first architecture.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-16">
        {[
          {
            title: "End-to-End Encryption",
            desc: "All file transfers are encrypted using DTLS (Datagram Transport Layer Security) as part of the WebRTC standard. Data is never decrypted in transit.",
            icon: Lock
          },
          {
            title: "No Server Storage",
            desc: "Files are streamed directly between browsers. We never store a copy of your files on our servers.",
            icon: Server
          },
          {
            title: "Secure Signaling",
            desc: "Our signaling server only facilitates the initial handshake. It never touches your actual file data or encryption keys.",
            icon: Zap
          },
          {
            title: "Zero-Knowledge Sharing",
            desc: "We have no way to access your file contents. Your encryption keys are generated locally and never leave your devices.",
            icon: ShieldCheck
          },
          {
            title: "Anonymous Rooms",
            desc: "Room IDs are cryptographically random and expire automatically, ensuring your transfer sessions remain private.",
            icon: Globe
          },
          {
            title: "Browser Sandboxing",
            desc: "Leverages your browser's native security model to ensure file access is explicitly granted and isolated.",
            icon: Fingerprint
          }
        ].map((item) => (
          <div key={item.title} className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <item.icon className="mb-4 size-6 text-primary" />
            <h3 className="text-xl font-bold">{item.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>


      <div className="rounded-[2.5rem] border border-border bg-surface p-8 sm:p-12 mb-16">
        <h2 className="text-2xl font-bold mb-8">WebRTC Architecture</h2>
        <div className="space-y-12">
           <div className="flex flex-col md:flex-row items-center gap-8 justify-between text-center">
              <div className="flex flex-col items-center gap-3">
                 <div className="size-16 rounded-2xl bg-card border border-border shadow-soft flex items-center justify-center font-bold">A</div>
                 <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Browser A</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-2">
                 <div className="h-px w-full bg-border relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-surface border border-border text-[10px] font-bold uppercase tracking-tighter">Signaling (SDP/ICE)</div>
                 </div>
              </div>
              <div className="flex flex-col items-center gap-3">
                 <div className="size-16 rounded-2xl bg-primary text-primary-foreground shadow-glow flex items-center justify-center">
                    <Server className="size-8" />
                 </div>
                 <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Signaling Server</span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-2">
                 <div className="h-px w-full bg-border relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-surface border border-border text-[10px] font-bold uppercase tracking-tighter">Signaling (SDP/ICE)</div>
                 </div>
              </div>
              <div className="flex flex-col items-center gap-3">
                 <div className="size-16 rounded-2xl bg-card border border-border shadow-soft flex items-center justify-center font-bold">B</div>
                 <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Browser B</span>
              </div>
           </div>

           <div className="relative py-8">
              <div className="flex flex-col items-center justify-center gap-4">
                 <div className="flex items-center justify-between w-full max-w-md px-12">
                    <div className="size-4 rounded-full bg-primary" />
                    <div className="h-0.5 flex-1 bg-gradient-brand" />
                    <div className="size-4 rounded-full bg-primary" />
                 </div>
                 <div className="text-sm font-bold uppercase tracking-widest text-primary">Direct WebRTC DataChannel (E2EE)</div>
                 <p className="text-xs text-muted-foreground text-center max-w-sm">
                   Peer-to-peer connection established. Files flow directly between devices using DTLS encryption.
                 </p>
              </div>
           </div>
        </div>
      </div>

      <div className="prose-doc">
        <h2 className="text-2xl font-bold mb-6">Security & Privacy In Detail</h2>
        
        <h3>HTTPS Protection</h3>
        <p>The entire ShareDrop IO platform is served over HTTPS. This protects the communication between your browser and our infrastructure, preventing third parties from tampering with the application code or intercepting signaling metadata.</p>

        <h3>WebRTC & DTLS Encryption</h3>
        <p>We use WebRTC (Web Real-Time Communication) to establish a direct connection between your devices. All WebRTC data channels are encrypted using Datagram Transport Layer Security (DTLS). This is mandatory in the WebRTC standard and ensures that your files are encrypted before they leave your device and only decrypted once they reach the recipient.</p>

        <h3>Direct Transfers vs. TURN Fallback</h3>
        <p>Whenever possible, ShareDrop IO facilitates a direct peer-to-peer connection. If your network configuration (such as a strict firewall or symmetric NAT) prevents this, we use a TURN (Traversal Using Relays around NAT) server to relay the encrypted stream. In relay mode, data is never stored on the relay server; it is simply passed through, maintaining its end-to-end encryption.</p>

        <h3>Temporary Sessions & Room Security</h3>
        <p>Sharing rooms are temporary. Room IDs are cryptographically random and intended for short-lived sessions. Once a room is closed or times out, the signaling path is destroyed. For extra security in Internet Rooms, you can set a room password that is required before a device can join.</p>

        <h3>QR Security</h3>
        <p>Our QR pairing system generates a secure, short-lived token that is embedded in the QR code. This allows you to connect a mobile device to a PC without typing a URL or room code. The token expires shortly after use.</p>

        <h3>Abuse Prevention & Data Retention</h3>
        <p>Because files are transferred directly, ShareDrop IO does not store or have access to your file content. We collect minimal technical logs for operational stability and abuse prevention (such as rate limiting signaling requests). These logs are short-lived and do not include filenames or transfer metadata.</p>

        <h3>Browser Limitations</h3>
        <p>Browser-based sharing depends on your browser's security model. Modern browsers provide a sandbox that protects your device, but also imposes limits, such as memory buffering for large transfers on some mobile devices. We recommend keeping your browser updated for the best security and performance.</p>

        <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6">
          <div className="flex items-start gap-4">
             <Info className="size-5 text-primary shrink-0 mt-0.5" />
             <div>
               <h4 className="font-bold text-sm">Independent Project</h4>
               <p className="mt-2 text-sm text-primary/80 leading-relaxed">
                 ShareDrop IO is an independent file-sharing platform. We are not affiliated with ShareDrop, PairDrop, Snapdrop, or Apple. 
                 We aim to provide a modern, secure alternative for device-to-device sharing using the latest web standards.
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
