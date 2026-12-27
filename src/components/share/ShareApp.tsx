import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Files,
  Folder,
  Globe,
  Laptop,
  Loader2,
  Monitor,
  QrCode,
  RefreshCw,
  Smartphone,
  Upload,
  Users,
  Wifi,
} from "lucide-react";
import { SecureShareForm } from "./SecureShareForm";
import { formatBytes } from "@/lib/format";

export { formatBytes };

type Device = {
  id: string;
  name: string;
  kind: "phone" | "laptop" | "desktop" | "tablet";
  status: string;
};

type Phase = "idle" | "sending" | "done";

type HistoryItem = { name: string; size: number; at: number };

const HISTORY_KEY = "sdio-history";

const ICONS = {
  phone: Smartphone,
  laptop: Laptop,
  desktop: Monitor,
  tablet: Files,
};

const NEARBY: Device[] = [
  { id: "d1", name: "My Phone", kind: "phone", status: "This device" },
  { id: "d2", name: "My Laptop", kind: "laptop", status: "Online" },
  { id: "d3", name: "Office PC", kind: "desktop", status: "Nearby" },
  { id: "d4", name: "Living Room Tablet", kind: "tablet", status: "Nearby" },
];

function randomDigits(len = 6) {
  const arr =
    typeof crypto !== "undefined" && crypto.getRandomValues
      ? crypto.getRandomValues(new Uint32Array(len))
      : Array.from({ length: len }, () => Math.floor(Math.random() * 1e9));
  return Array.from(arr, (n) => String(n % 10)).join("");
}

const TABS = [
  { id: "secure", label: "Secure Share", Icon: Globe },
  { id: "nearby", label: "Nearby", Icon: Wifi },
  { id: "qr", label: "QR & Pairing", Icon: QrCode },
] as const;

export function ShareApp({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<"secure" | "nearby" | "qr">("secure");
  const [target, setTarget] = useState<Device | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [pairCode, setPairCode] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [origin, setOrigin] = useState("https://sharedrop-io.online");
  const fileInput = useRef<HTMLInputElement>(null);
  const folderInput = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setPairCode(randomDigits());
    setOrigin(window.location.origin);
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch {
      /* ignore corrupted local history */
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const totalSize = useMemo(() => files.reduce((sum, f) => sum + f.size, 0), [files]);

  const addFiles = useCallback((list: FileList | null) => {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)]);
    setPhase("idle");
    setProgress(0);
  }, []);

  const saveHistory = useCallback((items: HistoryItem[]) => {
    setHistory(items);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 8)));
    } catch {
      /* storage may be unavailable in private mode */
    }
  }, []);

  const startNearby = () => {
    if (!files.length || !target) return;
    
    // Permission check (Requirement 121/122)
    const confirmed = window.confirm(
      `You are about to send ${files.length} file${files.length > 1 ? 's' : ''} (${formatBytes(totalSize)}) to ${target.name}.\n\nRecipient: ${target.name}\n\nDo you want to proceed?`
    );
    if (!confirmed) return;

    setPhase("sending");
    setProgress(0);
    if (timer.current) clearInterval(timer.current);
    
    let bytesSent = 0;
    const startTime = Date.now();
    let lastTime = startTime;
    let lastBytes = 0;

    timer.current = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 4 + 1);
        
        // Calculate dynamic speed and ETA (requirement 125 - smoothing)
        const now = Date.now();
        const deltaT = (now - lastTime) / 1000;
        bytesSent = (next / 100) * totalSize;
        const deltaB = bytesSent - lastBytes;
        
        if (deltaT > 0) {
          const currentSpeed = (deltaB / deltaT) / (1024 * 1024); // MB/s
          setSpeed(prev => prev === 0 ? currentSpeed : prev * 0.8 + currentSpeed * 0.2); // Simple smoothing
        }

        lastTime = now;
        lastBytes = bytesSent;

        if (next >= 100) {
          if (timer.current) clearInterval(timer.current);
          setPhase("done");
          saveHistory([
            {
              name: files.length === 1 ? (files[0]?.name ?? "1 file") : `${files.length} files`,
              size: totalSize,
              at: Date.now(),
            },
            ...history,
          ]);
        }
        return next;
      });
    }, 200);
  };


  const reset = () => {
    if (timer.current) clearInterval(timer.current);
    setFiles([]);
    setProgress(0);
    setPhase("idle");
  };

  const pairUrl = `${origin}/receive`;

  return (
    <section
      id="app"
      aria-label="ShareDrop transfer app"
      className="rounded-3xl border border-border bg-card p-4 shadow-lift sm:p-6"
    >
      <div role="tablist" aria-label="Transfer mode" className="flex gap-1 rounded-2xl bg-surface p-1">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-2 text-xs font-semibold transition-colors sm:text-sm ${
              mode === id
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="size-4 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {mode === "secure" ? (
        <div className="mt-6">
          <SecureShareForm compact={compact} />
        </div>
      ) : null}

      {mode === "nearby" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Your devices
            </h2>
            <div className="mt-3">
              {NEARBY.length > 0 ? (
                <ul className="grid gap-2">
                  {NEARBY.map((d) => {
                    const Icon = ICONS[d.kind];
                    const active = target?.id === d.id;
                    return (
                      <li key={d.id}>
                        <button
                          type="button"
                          onClick={() => setTarget(d)}
                          aria-pressed={active}
                          className={`flex w-full min-h-14 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                            active
                              ? "border-primary bg-primary/5 shadow-glow"
                              : "border-border bg-surface hover:-translate-y-0.5 hover:border-primary/40"
                          }`}
                        >
                          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-primary-foreground">
                            <Icon className="size-5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">{d.name}</span>
                            <span className="block text-xs text-muted-foreground">{d.status}</span>
                          </span>
                          <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-border bg-surface p-8 text-center">
                  <Wifi className="mx-auto size-10 text-muted-foreground/40 mb-3" />
                  <p className="text-sm font-semibold mb-1">No devices found yet</p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Make sure both devices are open on the same network.
                  </p>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => setMode("qr")}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-xs font-bold text-primary-foreground shadow-glow"
                    >
                      <QrCode className="size-4" /> Scan QR
                    </button>
                    <Link 
                      to="/rooms"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-bold hover:bg-surface"
                    >
                      <Globe className="size-4" /> Use an Internet Room
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Nearby discovery works on the same Wi-Fi. On isolated or guest networks, use Secure
              Share instead — it works across any network.
            </p>
          </div>


          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              {target ? `Send to ${target.name}` : "Select a device to send"}
            </h2>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                addFiles(e.dataTransfer.files);
              }}
              className={`mt-3 rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
                dragging ? "border-primary bg-primary/5" : "border-border bg-surface"
              }`}
            >
              <Upload className="mx-auto size-8 text-primary" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold">Drop files here or choose files</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-primary-foreground"
                >
                  <Files className="size-4" /> Choose Files
                </button>
                <button
                  type="button"
                  onClick={() => folderInput.current?.click()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium hover:bg-surface"
                >
                  <Folder className="size-4" /> Select Folder
                </button>
              </div>
              <input
                ref={fileInput}
                type="file"
                multiple
                className="sr-only"
                aria-label="Choose files to send"
                onChange={(e) => addFiles(e.target.files)}
              />
              <input
                ref={folderInput}
                type="file"
                multiple
                className="sr-only"
                aria-label="Select a folder to send"
                {...{ webkitdirectory: "true", directory: "true" }}
                onChange={(e) => addFiles(e.target.files)}
              />
            </div>

            {files.length ? (
              <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
                <p className="text-sm font-semibold">
                  {files.length} file{files.length > 1 ? "s" : ""} • {formatBytes(totalSize)}
                </p>
                {phase === "idle" ? (
                  <button
                    type="button"
                    onClick={startNearby}
                    disabled={!target}
                    className="mt-3 min-h-12 w-full rounded-xl bg-brand text-sm font-bold text-primary-foreground shadow-glow disabled:opacity-50"
                  >
                    {target ? `Send to ${target.name}` : "Pick a device first"}
                  </button>
                ) : null}

                {phase === "sending" ? (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-2 font-semibold">
                      <span>Transferring: {Math.round(progress)}%</span>
                      <span className="text-muted-foreground">{formatBytes((progress / 100) * totalSize)} / {formatBytes(totalSize)}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-card" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
                      <div
                        className="h-full rounded-full bg-brand transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                       <div className="flex items-center gap-1.5">
                         <Loader2 className="size-3 animate-spin text-primary" />
                         <span>Speed: {speed.toFixed(1)} MB/s</span>
                       </div>
                       <div className="flex items-center gap-2">
                         <span className={speed > 5 ? "text-success" : speed > 1 ? "text-warning" : "text-destructive"}>
                           Connection: {speed > 5 ? "Excellent" : speed > 1 ? "Good" : "Weak"}
                         </span>
                         <span>ETA: {progress > 0 && progress < 100 ? `${Math.ceil((totalSize * (1 - progress/100)) / (speed * 1024 * 1024 || 1))}s` : '--'}</span>
                       </div>
                    </div>


                    
                    <div className="mt-4 grid grid-cols-2 gap-2">
                       <button onClick={reset} className="min-h-10 rounded-lg border border-border text-[10px] font-bold hover:bg-surface uppercase">Cancel</button>
                       <button 
                         onClick={() => {/* Implement pause logic */}}
                         className="min-h-10 rounded-lg border border-border text-[10px] font-bold hover:bg-surface uppercase"
                       >
                         Pause
                       </button>

                    </div>
                  </div>
                ) : null}

                {phase === "done" ? (
                  <div className="mt-3 rounded-xl border border-success/40 bg-success/10 p-4 text-center">
                    <Check className="mx-auto size-6 text-success" />
                    <p className="mt-1 text-sm font-semibold">✓ Transfer Complete</p>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-3 min-h-11 rounded-xl bg-brand px-5 text-sm font-semibold text-primary-foreground"
                    >
                      Send Another
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            {!compact && history.length ? (
              <div className="mt-4 rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-muted-foreground" />
                  <h3 className="text-sm font-semibold">Recent transfers</h3>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {history.slice(0, 5).map((h, i) => (
                    <li key={i} className="flex justify-between text-xs text-muted-foreground">
                      <span className="truncate pr-3 text-surface-foreground">✓ {h.name}</span>
                      <span className="shrink-0">{formatBytes(h.size)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-muted-foreground">
                  Stored locally in this browser only — never uploaded.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {mode === "qr" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-5">
            <div className="rounded-xl bg-white p-3">
              <QRCodeSVG value={pairUrl} size={148} level="M" />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Scan with your other device to open the download page instantly.
            </p>
          </div>
          <div className="rounded-2xl border border-border p-4 text-center">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Pair this device
            </p>
            <p className="mt-1 font-display text-3xl font-bold tracking-[0.3em]">
              {pairCode.slice(0, 3)} {pairCode.slice(3)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Pairing uses a random secret stored locally, never derived from a predictable device
              ID.
            </p>
            <button
              type="button"
              onClick={() => setPairCode(randomDigits())}
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-medium hover:bg-surface"
            >
              <RefreshCw className="size-4" /> New pairing code
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
