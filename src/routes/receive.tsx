import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Download, KeyRound, Loader2, Lock, ShieldCheck } from "lucide-react";
import { joinRoom } from "@/lib/transfer.functions";
import { formatBytes } from "@/lib/format";
import { seoMeta, breadcrumbLd } from "@/lib/site";

type RoomFile = {
  id: string;
  original_name: string;
  size_bytes: number;
  uploaded_at: string;
  downloadUrl: string | null;
};

type Room = { code: string; note: string | null; expires_at: string; has_password: boolean };

export const Route = createFileRoute("/receive")({
  head: () => ({
    ...seoMeta({
      title: "Receive Files — Open a Secure Share Link | ShareDrop IO",
      description:
        "Enter a 6-character room code or open a share link to download files sent to you. Password-protected shares stay locked until the correct password is entered.",
      path: "/receive",
    }),
    scripts: [
      breadcrumbLd([
        { name: "Home", item: "/" },
        { name: "Receive files", item: "/receive" },
      ]),
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    c: typeof search['c'] === "string" ? search['c'].toUpperCase().slice(0, 6) : undefined,
  }),
  component: ReceivePage,
});

function ReceivePage() {
  const { c } = Route.useSearch();
  const joinRoomFn = useServerFn(joinRoom);

  const [code, setCode] = useState(c ?? "");
  const [password, setPassword] = useState("");
  const [needsPassword, setNeedsPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [files, setFiles] = useState<RoomFile[]>([]);

  const open = async (nextCode: string, nextPassword?: string) => {
    if (nextCode.length !== 6) return;
    setLoading(true);
    setError(null);
    try {
      const res = await joinRoomFn({
        data: { code: nextCode, ...(nextPassword ? { password: nextPassword } : {}) },
      });
      if (res.status === "not_found") {
        setError("That code does not match an active share. It may have expired.");
      } else if (res.status === "password_required") {
        setNeedsPassword(true);
      } else if (res.status === "password_invalid") {
        setNeedsPassword(true);
        setError("Incorrect password. Please try again.");
      } else {
        setNeedsPassword(false);
        setRoom(res.room);
        setFiles(res.files);
      }
    } catch (err) {
      console.error("Failed to open share:", err);
      setError("Could not open this share. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (c && c.length === 6) void open(c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Receive files</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Enter the 6-character code you were given, or open the share link directly. Protected shares
        ask for a password before any download link is created.
      </p>

      <div className="mt-8 rounded-3xl border border-border bg-card p-5 shadow-lift sm:p-6">
        <label htmlFor="room-code" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Share code
        </label>
        <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <input
            id="room-code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase().replace(/\s/g, "").slice(0, 6))}
            placeholder="ABC123"
            className="min-h-12 w-full rounded-xl border border-input bg-background px-4 font-mono text-lg tracking-[0.3em]"
          />
          <button
            type="button"
            onClick={() => void open(code, password || undefined)}
            disabled={code.length !== 6 || loading}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-primary-foreground shadow-glow disabled:opacity-50"
          >
            {loading ? <Loader2 className="size-4 animate-spin" /> : null}
            {loading ? "Opening" : "Open share"}
          </button>
        </div>

        {needsPassword ? (
          <div className="mt-4 rounded-2xl border border-primary/30 bg-primary/5 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Lock className="size-4 text-primary" /> This share is password protected
            </p>
            <div className="relative mt-3">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="password"
                value={password}
                aria-label="Share password"
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void open(code, password);
                }}
                placeholder="Enter password"
                className="min-h-12 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => void open(code, password)}
              disabled={!password || loading}
              className="mt-3 min-h-12 w-full rounded-xl bg-brand text-sm font-bold text-primary-foreground disabled:opacity-50"
            >
              Unlock files
            </button>
          </div>
        ) : null}

        {error ? (
          <p className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}

        {loading && !room ? (
          <div className="mt-5 space-y-2" aria-hidden="true">
            <div className="h-12 animate-pulse rounded-xl bg-surface" />
            <div className="h-12 animate-pulse rounded-xl bg-surface" />
          </div>
        ) : null}

        {room ? (
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 font-semibold text-success">
                <ShieldCheck className="size-3.5" /> Unlocked
              </span>
              <span>Expires {new Date(room.expires_at).toLocaleString()}</span>
            </div>
            {room.note ? (
              <p className="mt-3 rounded-xl bg-surface px-3 py-2 text-sm">“{room.note}”</p>
            ) : null}

            {files.length ? (
              <ul className="mt-4 space-y-2">
                {files.map((f) => (
                  <li
                    key={f.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2.5"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{f.original_name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {formatBytes(f.size_bytes)}
                      </span>
                    </span>
                    {f.downloadUrl ? (
                      <a
                        href={f.downloadUrl}
                        download={f.original_name}
                        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-primary-foreground"
                      >
                        <Download className="size-4" /> Save
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">
                This share is empty — the sender may still be uploading.
              </p>
            )}
          </div>
        ) : null}
      </div>

      <div className="prose-doc mt-10">
        <h2>How receiving works</h2>
        <p>
          Every share lives in a room identified by a random 6-character code. Opening a room returns
          short-lived signed download links, so a copied download URL stops working shortly after it
          is issued. When the sender set a password, the file list is only returned after the
          password is verified on the server — the password itself is stored as a salted bcrypt hash
          and never sent back to the browser.
        </p>
        <h2>If a share does not open</h2>
        <ul>
          <li>Check the code carefully: codes never contain the letters I, L or O, or the digits 0 and 1.</li>
          <li>Shares expire automatically after 1 hour, 6 hours, 24 hours or 3 days, whichever the sender picked.</li>
          <li>Ask the sender to create a new share if the link has expired — expired rooms cannot be revived.</li>
        </ul>
      </div>
    </div>
  );
}
