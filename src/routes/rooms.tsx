import { createFileRoute, Link } from "@tanstack/react-router";
import { seoMeta } from "@/lib/site";
import { Users, Globe, Plus, ArrowRight, Shield, Clock, Lock } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/rooms")({
  head: () => seoMeta({ 
    title: 'Internet Transfer Rooms — ShareDrop IO', 
    description: 'Create a private room to transfer files between devices on different networks securely.', 
    path: "/rooms" 
  }),
  component: Page,
});

function Page() {
  const [roomName, setRoomName] = useState("");

  const createRoom = () => {
    const id = Math.random().toString(36).substring(2, 10).toUpperCase();
    window.location.href = `/room/${id}`;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-12 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-brand/10 text-primary">
          <Globe className="size-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Internet Transfer Rooms</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Connect devices across different networks using a private, secure transfer room.
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-8 shadow-lift">
          <h2 className="text-xl font-bold mb-2">Create a New Room</h2>
          <p className="text-sm text-muted-foreground mb-6">Start a new private session for secure file transfers.</p>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="room-name" className="block text-sm font-medium mb-1.5">Room Name (Optional)</label>
              <input 
                id="room-name"
                type="text" 
                placeholder="e.g. Project Delivery"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 outline-none focus:border-primary transition-colors"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Expiration</label>
                <select className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary">
                  <option>1 Hour</option>
                  <option>6 Hours</option>
                  <option selected>24 Hours</option>
                  <option disabled className="text-muted-foreground italic">7 Days (Pro)</option>
                </select>

              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Room Type</label>
                <select className="w-full rounded-xl border border-border bg-surface px-3 py-3 text-sm outline-none focus:border-primary">
                  <option>Public Link</option>
                  <option>Password Protected</option>
                </select>
              </div>
            </div>

            <button 
              onClick={createRoom}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-4 text-base font-bold text-primary-foreground shadow-glow hover:opacity-90 transition-opacity"
            >
              <Plus className="size-5" /> Create Room
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-8 flex flex-col justify-center">
          <h2 className="text-xl font-bold mb-6 text-center">Why use Rooms?</h2>
          <div className="space-y-6">
            {[
              {
                title: "Cross-Network Sharing",
                desc: "Transfer files between a device at home and another at work, or anywhere in the world.",
                icon: Globe
              },
              {
                title: "Persistent Discovery",
                desc: "Unlike nearby discovery, room members stay connected as long as the page is open.",
                icon: Users
              },
              {
                title: "Enhanced Privacy",
                desc: "Files are uploaded over HTTPS to Cloudflare storage and removed after the room expires. Rooms allow 10 files of up to 95 MB each.",
                icon: Shield
              }
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-card border border-border text-primary shadow-soft">
                  <item.icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 prose-doc">
        <h2 className="text-center mb-10">Frequently Asked Questions</h2>
        <div className="grid gap-4 sm:grid-cols-2 max-w-4xl mx-auto">
          {[
            {
              q: "Are my files stored on your servers?",
              a: "Files are uploaded over HTTPS to Cloudflare storage and removed after the room expires. Rooms allow 10 files of up to 95 MB each."
            },
            {
              q: "How many people can join a room?",
              a: "Default rooms support up to 10 simultaneous connections for optimal performance."
            },
            {
              q: "Can I protect my room with a password?",
              a: "Yes, when creating a room you can choose 'Password Protected' to add an extra layer of security."
            },
            {
              q: "Does the link expire?",
              a: "Yes, all rooms and their shared data are completely purged after the selected expiration period (max 24h)."
            }
          ].map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h4 className="font-bold text-sm mb-2">{faq.q}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
