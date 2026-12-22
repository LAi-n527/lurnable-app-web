"use client";
import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";

type Kind = "waitlist" | "good";
type Status = { tone: "ok" | "error"; text: string } | null;

const BOX: Record<"ok" | "error", CSSProperties> = {
  ok: { background: "#effcd2", color: "#1e174d" },
  error: { background: "#fdeceb", color: "#b42318" },
};

/**
 * Wraps a design board's form fields and makes them work.
 * waitlist → POST /api/atlas/waitlist (forwarded to lurnable.ai, which keeps the list).
 * good     → opens an email to the team with the application filled in (no data is stored on this site).
 */
export function FormHost({ kind, style, children }: { kind: Kind | string; style?: CSSProperties; children: ReactNode }) {
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (kind === "waitlist") {
      if (!f.get("consent")) {
        setStatus({ tone: "error", text: "Please Tick \u201cEmail Me When Atlas Opens\u201d So We Can Let You Know." });
        return;
      }
      setBusy(true);
      if (!f.get("consent")) {
        setStatus({ tone: "error", text: "Please Tick \u201cEmail Me When Atlas Opens\u201d So We Can Let You Know." });
        return;
      }
      try {
        const r = await fetch("/api/atlas/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: f.get("email"), who: f.get("who") || "parent", path: "unsure", consent: true }),
        });
        if (!r.ok) throw new Error(String(r.status));
        setStatus({ tone: "ok", text: "You\u2019re on the List. We\u2019ll Email You as Soon as Career Assessments Open." });
        e.currentTarget?.reset?.();
      } catch {
        setStatus({ tone: "error", text: "Sorry, That Didn\u2019t Go Through. Please Try Again, or Message Us on WhatsApp." });
      } finally {
        setBusy(false);
      }
      return;
    }
    if (kind === "good") {
      const rows = [
        ["Organisation", "org"], ["Organisation Type", "orgType"], ["Country of Registration", "country"],
        ["Charity or Registration Number", "regNumber"], ["Name", "name"], ["Role", "role"], ["Email", "email"],
        ["Approximate Number of Young People", "size"], ["Mission & the Young People We Support", "mission"],
      ];
      const body = rows.map(([label, key]) => `${label}: ${String(f.get(key) ?? "").trim()}`).join("\n");
      const subject = `Lurnable for Good Application: ${String(f.get("org") ?? "").trim()}`;
      window.location.href = `mailto:info@lurnable.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ tone: "ok", text: "Your Email App Should Open With the Application Filled In. Press Send & We\u2019ll Reply Within a Few Working Days." });
    }
  }

  return (
    <form onSubmit={onSubmit} style={style} aria-busy={busy}>
      {children}
      {status && (
        <p role="status" style={{ ...BOX[status.tone], borderRadius: 12, padding: "10px 14px", fontSize: 14, fontWeight: 700, margin: "12px 0 0" }}>
          {status.text}
        </p>
      )}
    </form>
  );
}
