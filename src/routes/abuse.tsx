import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbLd, seoMeta } from "@/lib/site";
import { useState } from "react";

export const Route = createFileRoute("/abuse")({
  head: () =>
    seoMeta({
      title: "Report Abuse — ShareDrop IO",
      description:
        "Report a room, share link or transfer used for harmful or illegal content. Explains what we can and cannot see, and what happens after a report.",
      path: "/abuse",
      scripts: [
        breadcrumbLd([
          { name: "Home", item: "/" },
          { name: "Report abuse", item: "/abuse" },
        ]),
      ],
    }),
  component: AbusePage,
});

const TARGETS = ["Room", "Share link", "Transfer", "Other"];

function AbusePage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    target: TARGETS[0],
    reference: "",
    details: "",
    email: "",
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (form.details.trim().length < 20) {
      setError("Please describe what happened in at least 20 characters.");
      return;
    }
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Abuse reporter",
          email: form.email.trim() || "anonymous@report.invalid",
          subject: `Abuse report — ${form.target}`,
          message: `Reference: ${form.reference.trim() || "not provided"}\n\n${form.details.trim()}`,
        }),
      });
      if (!res.ok) throw new Error("We could not submit the report right now.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Report abuse" }]} />
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Report abuse</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Use this form to report a room, share link or transfer being used to distribute harmful or
        illegal content, or to harass someone.
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
        <h2 className="font-semibold text-surface-foreground">What we can actually see</h2>
        <p className="mt-2">
          Transfers are direct between browsers and encrypted in transit, so we cannot read file
          contents or reconstruct a past transfer. What we can act on is a live room or share
          reference: we can close it, block re-creation and retain the technical record needed to
          respond to a lawful request. Please include the room code or link and the time.
        </p>
      </div>

      {sent ? (
        <div role="status" className="mt-8 rounded-2xl border border-primary/30 bg-primary/5 p-6">
          <h2 className="text-xl font-semibold">Report submitted</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Thank you. Reports are reviewed by a human. If you left an email we may contact you for
            detail; reporter identities are not shared with the reported party.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block text-sm">
            <span className="font-medium">What are you reporting?</span>
            <select
              value={form.target}
              onChange={(e) => setForm({ ...form, target: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
            >
              {TARGETS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium">Room code or link (if you have it)</span>
            <input
              maxLength={300}
              value={form.reference}
              onChange={(e) => setForm({ ...form, reference: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium">What happened?</span>
            <textarea
              required
              rows={6}
              maxLength={2000}
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium">Your email (optional)</span>
            <input
              type="email"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"
            />
          </label>
          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Submit report
          </button>
        </form>
      )}

      <p className="mt-8 text-sm text-muted-foreground">
        For emergencies involving immediate danger, contact your local authorities first. See also{" "}
        <Link to="/terms" className="text-primary underline">
          terms of use
        </Link>{" "}
        and{" "}
        <Link to="/legal" className="text-primary underline">
          legal information
        </Link>
        .
      </p>
    </div>
  );
}
