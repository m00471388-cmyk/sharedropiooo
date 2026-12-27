import { useCallback, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  FileText,
  Files,
  Folder,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  Mail,
  MessageCircle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { createRoom, requestUpload } from "@/lib/transfer.functions";
import { formatBytes } from "@/lib/format";

type Phase = "idle" | "uploading" | "done" | "failed";

type ShareResult = {
  code: string;
  url: string;
  expiresAt: string;
  password: string | null;
  note: string | null;
  fileCount: number;
  totalSize: number;
};

const EXPIRY_OPTIONS = [
  { hours: 1 as const, label: "1 hour" },
  { hours: 6 as const, label: "6 hours" },
  { hours: 24 as const, label: "24 hours" },
  { hours: 72 as const, label: "3 days" },
];

const FREE_MAX_FILES = 10;
const FREE_MAX_TOTAL = 950 * 1024 * 1024; // 10 files x 95 MB

function generatePassword() {
  const alphabet = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes =
    typeof crypto !== "undefined" && crypto.getRandomValues
      ? crypto.getRandomValues(new Uint8Array(10))
      : Array.from({ length: 10 }, () => Math.floor(Math.random() * 256));
  return Array.from(bytes, (n) => alphabet[n % alphabet.length]).join("");
}

function CopyButton({
  value,
  label,
  variant = "outline",
}: {
  value: string;
  label: string;
  variant?: "outline" | "solid";
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
        variant === "solid"
          ? "bg-brand text-primary-foreground shadow-glow"
          : "border border-border bg-card hover:bg-surface"
      }`}
    >
      {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
      {copied ? "Copied" : label}
    </button>
  );
}

export function SecureShareForm({ compact = false }: { compact?: boolean }) {
  const createRoomFn = useServerFn(createRoom);
  const requestUploadFn = useServerFn(requestUpload);

  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [protect, setProtect] = useState(true);
  const [password, setPassword] = useState("");
  const [expiryHours, setExpiryHours] = useState<1 | 6 | 24 | 72>(6);
  const [note, setNote] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [currentFile, setCurrentFile] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ShareResult | null>(null);

  const fileInput = useRef<HTMLInputElement>(null);
  const folderInput = useRef<HTMLInputElement>(null);

  const totalSize = useMemo(() => files.reduce((sum, f) => sum + f.size, 0), [files]);
  const overLimit = files.length > FREE_MAX_FILES || totalSize > FREE_MAX_TOTAL;

  const addFiles = useCallback((list: FileList | null) => {
    if (!list?.length) return;
    setFiles((prev) => [...prev, ...Array.from(list)]);
    setPhase("idle");
    setError(null);
  }, []);

  const removeFile = (index: number) =>
    setFiles((prev) => prev.filter((_, i) => i !== index));

  const submit = async () => {
    if (!files.length || overLimit) return;
    const usedPassword = protect ? (password.trim() || generatePassword()) : null;
    if (protect && usedPassword && usedPassword.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    setPhase("uploading");
    setProgress(2);
    setError(null);

    try {
      const { room } = await createRoomFn({
        data: {
          ...(usedPassword ? { password: usedPassword } : {}),
          ...(note.trim() ? { note: note.trim() } : {}),
          expiryHours,
        },
      });

      for (let i = 0; i < files.length; i++) {
        const file = files[i]!;
        setCurrentFile(file.name);
        const { signedUrl } = await requestUploadFn({
          data: {
            roomId: room.id, token: room.token,
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
          },
        });

        // TUS-like chunked upload would be ideal, but for now we stream the file object directly
        // which browser-fetch handles as a stream for the body.
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", signedUrl, true);
        xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
        
        const uploadFinished = new Promise((resolve, reject) => {
          xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
              const fileProgress = (e.loaded / e.total) * 100;
              const totalProgress = Math.round(((i + (fileProgress / 100)) / files.length) * 100);
              setProgress(totalProgress);
            }
          };
          xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve(true) : reject(new Error("Upload failed")));
          xhr.onerror = () => reject(new Error("Upload failed"));
        });

        xhr.send(file);
        await uploadFinished;
        setProgress(Math.round(((i + 1) / files.length) * 100));
      }

      const origin = typeof window !== "undefined" ? window.location.origin : "";
      setResult({
        code: room.code,
        url: `${origin}/receive?c=${room.code}`,
        expiresAt: room.expires_at,
        password: usedPassword,
        note: note.trim() || null,
        fileCount: files.length,
        totalSize,
      });
      setCurrentFile(null);
      setPhase("done");
    } catch (err) {
      console.error("Secure share failed:", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setPhase("failed");
    }
  };

  const resetAll = () => {
    setFiles([]);
    setResult(null);
    setPhase("idle");
    setProgress(0);
    setPassword("");
    setNote("");
    setError(null);
  };

  if (phase === "done" && result) {
    const shareText = [
      `I sent you ${result.fileCount} file${result.fileCount > 1 ? "s" : ""} (${formatBytes(result.totalSize)}).`,
      `Link: ${result.url}`,
      `Code: ${result.code}`,
      result.password ? `Password: ${result.password}` : null,
      `Expires: ${new Date(result.expiresAt).toLocaleString()}`,
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-success/40 bg-success/10 p-5 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-success/20">
            <Check className="size-6 text-success" />
          </span>
          <h3 className="mt-3 font-display text-xl font-bold">Your share is ready</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {result.fileCount} file{result.fileCount > 1 ? "s" : ""} • {formatBytes(result.totalSize)} •
            expires {new Date(result.expiresAt).toLocaleString()}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="space-y-3">
            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Share link
              </p>
              <p className="mt-1 break-all text-sm font-medium">{result.url}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton value={result.url} label="Copy link" variant="solid" />
                <CopyButton value={shareText} label="Copy all details" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Room code
                </p>
                <p className="mt-1 font-display text-2xl font-bold tracking-[0.28em]">
                  {result.code}
                </p>
                <div className="mt-2">
                  <CopyButton value={result.code} label="Copy code" />
                </div>
              </div>
              <div className="rounded-2xl border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Password
                </p>
                {result.password ? (
                  <>
                    <p className="mt-1 break-all font-mono text-lg font-semibold">
                      {result.password}
                    </p>
                    <div className="mt-2">
                      <CopyButton value={result.password} label="Copy password" />
                    </div>
                  </>
                ) : (
                  <p className="mt-1 text-sm text-muted-foreground">
                    No password — anyone with the link can download.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-surface"
              >
                <MessageCircle className="size-4 text-primary" /> WhatsApp
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent("Files shared with you")}&body=${encodeURIComponent(shareText)}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-surface"
              >
                <Mail className="size-4 text-primary" /> Email
              </a>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-surface"
              >
                <Plus className="size-4" /> New share
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-surface p-4">
            <div className="rounded-xl bg-white p-3">
              <QRCodeSVG value={result.url} size={compact ? 120 : 148} level="M" />
            </div>
            <p className="max-w-[10rem] text-center text-xs text-muted-foreground">
              Scan to open the download page on a phone.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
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
        className={`relative overflow-hidden rounded-3xl border-2 border-dashed p-6 text-center transition-all sm:p-8 ${
          dragging
            ? "scale-[1.01] border-primary bg-primary/10"
            : "border-border bg-surface hover:border-primary/40"
        }`}
      >
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow">
          <Upload className="size-6" />
        </span>
        <p className="mt-3 font-display text-lg font-bold">Drop files to share securely</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Encrypted in transit • password optional • auto-expiring link
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            <Files className="size-4" /> Choose files
          </button>
          <button
            type="button"
            onClick={() => folderInput.current?.click()}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold hover:bg-surface"
          >
            <Folder className="size-4" /> Select folder
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          multiple
          aria-label="Choose files to share"
          className="sr-only"
          onChange={(e) => addFiles(e.target.files)}
        />
        <input
          ref={folderInput}
          type="file"
          multiple
          aria-label="Select a folder to share"
          className="sr-only"
          {...{ webkitdirectory: "true", directory: "true" }}
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {files.length ? (
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h3 className="truncate text-sm font-semibold">
              {files.length} file{files.length > 1 ? "s" : ""} • {formatBytes(totalSize)}
            </h3>
            <button
              type="button"
              onClick={() => setFiles([])}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-3.5" /> Clear
            </button>
          </div>
          <ul className="mt-3 max-h-52 space-y-2 overflow-y-auto pr-1">
            {files.map((f, i) => (
              <li
                key={`${f.name}-${i}`}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-surface px-3 py-2"
              >
                <FileText className="size-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{f.name}</span>
                  <span className="block text-xs text-muted-foreground">{formatBytes(f.size)}</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  aria-label={`Remove ${f.name}`}
                  className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-card hover:text-destructive"
                >
                  <X className="size-4" />
                </button>
              </li>
            ))}
          </ul>
          {overLimit ? (
            <p className="mt-3 rounded-xl bg-warning/15 px-3 py-2 text-xs text-warning-foreground">
              Free limit is {FREE_MAX_FILES} files and 95 MB per file. Remove a few files, or
              unlock unlimited shares with the one-time licence.
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-2xl border border-border bg-card p-4">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <ShieldCheck className="size-4 text-primary" /> Protection settings
        </h3>

        <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-surface px-3 py-3">
          <span className="flex min-w-0 items-center gap-2">
            <Lock className="size-4 shrink-0 text-primary" />
            <span className="min-w-0">
              <span className="block text-sm font-medium">Require a password</span>
              <span className="block text-xs text-muted-foreground">
                Recipients must type it before any download starts.
              </span>
            </span>
          </span>
          <input
            type="checkbox"
            checked={protect}
            onChange={(e) => setProtect(e.target.checked)}
            className="size-5 shrink-0 accent-[var(--color-primary)]"
          />
        </label>

        {protect ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Auto-generated if left empty"
                aria-label="Share password"
                className="min-h-12 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() => setPassword(generatePassword())}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold hover:bg-surface"
            >
              <RefreshCw className="size-4" /> Generate
            </button>
          </div>
        ) : null}

        <div className="mt-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Clock className="size-3.5" /> Link expires in
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {EXPIRY_OPTIONS.map((opt) => (
              <button
                key={opt.hours}
                type="button"
                aria-pressed={expiryHours === opt.hours}
                onClick={() => setExpiryHours(opt.hours)}
                className={`min-h-11 rounded-xl border text-sm font-semibold transition-colors ${
                  expiryHours === opt.hours
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="share-note" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Message for the recipient (optional)
          </label>
          <textarea
            id="share-note"
            value={note}
            maxLength={280}
            rows={2}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Final invoice + signed contract"
            className="mt-2 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={!files.length || overLimit || phase === "uploading"}
        className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-brand px-6 py-3.5 text-base font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-50"
      >
        {phase === "uploading" ? (
          <>
            <Loader2 className="size-5 animate-spin" /> Uploading… {progress}%
          </>
        ) : (
          <>
            <Link2 className="size-5" /> Create secure share link
            <ArrowRight className="size-4" />
          </>
        )}
      </button>

      {phase === "uploading" ? (
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-brand transition-all duration-300"
              style={{ width: `${Math.max(progress, 4)}%` }}
            />
          </div>
          <p className="mt-2 truncate text-xs text-muted-foreground">
            {currentFile ? `Uploading ${currentFile}` : "Preparing your secure room…"}
          </p>
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4">
          <p className="text-sm font-semibold text-destructive">Share failed</p>
          <p className="mt-1 text-xs text-muted-foreground">{error}</p>
          <button
            type="button"
            onClick={() => {
              setError(null);
              setPhase("idle");
            }}
            className="mt-3 min-h-11 rounded-xl bg-brand px-5 text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
        </div>
      ) : null}
    </div>
  );
}
