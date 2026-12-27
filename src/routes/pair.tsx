import { createFileRoute } from "@tanstack/react-router";
import { RefreshCw, Smartphone, Laptop, Check, X } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/pair")({
  component: PairPage,
});

function PairPage() {
  const [code, setCode] = useState("482 931");
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateCode = () => {
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    setCode(`${newCode.slice(0, 3)} ${newCode.slice(3)}`);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">Pair This Device</h1>
      <p className="text-lg text-muted-foreground mb-12">
        Pair your frequently used devices for faster sharing. No account needed.
      </p>

      <div className="rounded-3xl border border-border bg-card p-8 shadow-lift mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
          Your Pairing Code
        </p>
        <div className="flex flex-col items-center">
          <div className="font-display text-6xl font-bold tracking-[0.2em] mb-4">
            {code}
          </div>
          <button 
            onClick={copyCode}
            className="mb-8 text-xs font-bold text-primary hover:underline uppercase tracking-wider"
          >
            {copied ? "Copied!" : "Copy Code"}
          </button>
        </div>
        
        <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8">
          Enter this code on your other device or scan the QR code to pair them securely.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={generateCode}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-semibold hover:bg-surface"
          >
            <RefreshCw className="size-4" /> Refresh Code
          </button>
          <button className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-primary-foreground shadow-glow">
             Show QR Code
          </button>
        </div>
      </div>

      <div className="text-left">
        <h2 className="text-xl font-bold mb-6">Paired Devices</h2>
        <div className="grid gap-4">
          {[
            { name: "My iPhone", type: "phone", date: "Last active: 2 hours ago" },
            { name: "Work Laptop", type: "laptop", date: "Last active: Yesterday" }
          ].map((device) => (
            <div key={device.name} className="flex items-center justify-between p-4 rounded-2xl border border-border bg-surface">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-card">
                  {device.type === 'phone' ? <Smartphone className="size-5" /> : <Laptop className="size-5" />}
                </div>
                <div>
                  <h3 className="font-semibold">{device.name}</h3>
                  <p className="text-xs text-muted-foreground">{device.date}</p>
                </div>
              </div>
              <button className="p-2 text-muted-foreground hover:text-destructive">
                <X className="size-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
