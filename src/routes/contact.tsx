import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbLd, seoMeta } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () =>
    seoMeta({
      title: "Contact ShareDrop IO — Support, Security & Abuse Reports",
      description:
        "Get in touch with the ShareDrop IO team about support questions, technical problems, security disclosures or abuse reports.",
      path: "/contact",
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Contact", item: "/contact" },
        ]),
      ],
    }),
  component: ContactPage,
});

type Status = "idle" | "sending" | "sent" | "error";

const SUBJECTS = [
  "General support",
  "Technical problem",
  "Security concern",
  "Abuse report",
  "Feedback",
];

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: SUBJECTS[0],
    message: "",
    website: "", // honeypot
  });

  function validate() {
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (name.length < 2 || name.length > 100) return "Please enter your name (2-100 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 255)
      return "Please enter a valid email address.";
    if (message.length < 20) return "Please describe your question in at least 20 characters.";
    if (message.length > 2000) return "Please keep your message under 2000 characters.";
    return null;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const problem = validate();
    if (problem) {
      setError(problem);
      setStatus("error");
      return;
    }
    if (form.website) {
      // Honeypot filled — silently accept without sending.
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject,
          message: form.message.trim(),
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "We could not send your message right now.");
      }
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Contact ShareDrop IO</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Questions, bug reports, security disclosures and abuse reports all reach the same inbox.
        Choose a subject so we can route it correctly.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          {
            t: "General support",
            d: "How to use rooms, QR pairing, installing the app, language questions.",
          },
          {
            t: "Technical problems",
            d: "Devices not appearing, transfers stalling, browser-specific failures.",
          },
          {
            t: "Security concerns",
            d: "Responsible disclosure. Include steps to reproduce; we will not pursue good-faith research.",
          },
          {
            t: "Abuse reporting",
            d: "Report a room or share used to distribute harmful content, with the room code and time.",
          },
        ].map((c) => (
          <div key={c.t} className="rounded-2xl border border-border bg-card p-5">
            <h2 className="font-semibold">{c.t}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
          </div>
        ))}
      </div>

      {status === "sent" ? (
        <div
          role="status"
          className="mt-10 rounded-2xl border border-primary/30 bg-primary/5 p-6"
        >
          <h2 className="text-xl font-semibold">Message received</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Thanks — we have your message. Support is handled by a small team, so replies can take
            a few days. In the meantime, the{" "}
            <Link to="/troubleshooting" className="text-primary underline">
              troubleshooting guide
            </Link>{" "}
            solves most connection problems.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="font-medium">Name</span>
              <input
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              <span className="font-medium">Email</span>
              <input
                required
                type="email"
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
              />
            </label>
          </div>
          <label className="block text-sm">
            <span className="font-medium">Subject</span>
            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
            >
              {SUBJECTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium">Message</span>
            <textarea
              required
              rows={7}
              maxLength={2000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
            />
            <span className="mt-1 block text-xs text-muted-foreground">
              {form.message.length}/2000
            </span>
          </label>

          {/* Honeypot: hidden from humans, filled by naive bots. */}
          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </label>
          </div>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="text-xs text-muted-foreground">
            We store only what you type here, and only to answer you. See the{" "}
            <Link to="/privacy" className="underline">
              privacy policy
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}
