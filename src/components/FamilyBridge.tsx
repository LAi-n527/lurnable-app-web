"use client";
// Talks to the family dashboard (my.lurnable.app) through the old app's family bridge
// (/api/family/*, passed through to Replit, which signs each call for lurnable.ai).
// Families only; nothing here runs for school or B2B accounts (the bridge refuses them).
import { useEffect, useState } from "react";

const DASHBOARD = "https://my.lurnable.app";

function readCookie(name: string) {
  return document.cookie.split("; ").find((c) => c.startsWith(name + "="))?.split("=")[1] ?? "";
}
async function csrf() {
  if (!readCookie("csrf_token")) await fetch("/api/csrf-token", { credentials: "include", cache: "no-store" }).catch(() => null);
  return readCookie("csrf_token");
}

type Stat = { value?: unknown; label?: unknown; note?: unknown };
type Result = { title?: unknown; lead?: unknown; band?: unknown; stats?: Stat[]; list?: unknown[] } & Record<string, unknown>;
const text = (v: unknown, max = 200) => (typeof v === "string" || typeof v === "number" ? String(v).slice(0, max) : undefined);

// Only plain words and numbers go to the dashboard: no styles, no functions, well under 20 KB.
function clean(r: Result) {
  return {
    title: text(r.title),
    lead: text(r.lead, 400),
    band: text(r.band, 60),
    stats: (r.stats ?? []).slice(0, 8).map((s) => ({ value: text(s.value, 60), label: text(s.label, 80), note: text(s.note, 120) })),
    notes: (r.list ?? []).slice(0, 6).map((l) => text(l, 200)).filter(Boolean),
    page: typeof window !== "undefined" ? window.location.pathname : undefined,
  };
}

type State = "idle" | "saving" | "saved" | "signin" | "link" | "family" | "later" | "error";

export function SaveResult({ tool, result }: { tool: string; result: Result }) {
  const [state, setState] = useState<State>("idle");
  const toolName = typeof document !== "undefined" ? document.title.split("·")[0].trim() : tool;

  async function save() {
    setState("saving");
    try {
      const r = await fetch("/api/family/tool-results", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", "x-csrf-token": await csrf() },
        body: JSON.stringify({
          tool_key: tool,
          title: `${toolName}${result.title ? ": " + text(result.title, 120) : ""}`.slice(0, 160),
          summary: text(result.lead, 300),
          result: clean(result),
        }),
      });
      if (r.status === 201 || r.ok) return setState("saved");
      if (r.status === 401) return setState("signin");
      if (r.status === 404) return setState("link");
      if (r.status === 403) return setState("family");
      if (r.status === 429) return setState("later");
      setState("error");
    } catch {
      setState("error");
    }
  }

  const here = typeof window !== "undefined" ? window.location.pathname + window.location.search : "/";
  const btn: React.CSSProperties = { background: "#1e174d", color: "#fff", border: 0, borderRadius: 12, padding: "11px 16px", font: "800 14px Figtree,sans-serif", cursor: "pointer" };
  const link: React.CSSProperties = { color: "#4f46e5", fontWeight: 800 };
  const msg: Record<Exclude<State, "idle" | "saving">, React.ReactNode> = {
    saved: <>Saved. <a href={`${DASHBOARD}/home/tools`} style={link}>See It in My Dashboard</a></>,
    signin: <>Sign In Free to Save Results. <a href={`/auth?redirect=${encodeURIComponent(here)}`} style={link}>Sign In</a></>,
    link: <>Open Your Dashboard Once to Link It, Then Save Again. <a href="/api/handoff/family" target="_blank" rel="noopener" style={link}>Open My Dashboard</a></>,
    family: <>Saving Results Is for Family Accounts.</>,
    later: <>You&rsquo;ve Saved a Lot This Hour. Please Try Again Later.</>,
    error: <>Couldn&rsquo;t Save Just Now. Please Try Again.</>,
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, background: "#fff", borderRadius: 14, padding: "12px 14px" }}>
      {state === "idle" || state === "saving" || state === "error" ? (
        <button type="button" onClick={save} disabled={state === "saving"} style={{ ...btn, opacity: state === "saving" ? 0.7 : 1 }}>
          {state === "saving" ? "Saving…" : "Save to My Dashboard"}
        </button>
      ) : null}
      <span style={{ fontSize: 14, color: "#1e174d" }}>
        {state === "idle" || state === "saving" ? "Keep This Result With Your Shortlist & Atlas." : msg[state as keyof typeof msg]}
      </span>
    </div>
  );
}

type Summary = { atlas?: "none" | "bought" | "started" | string; dashboard?: string };

// A quiet line on Career Assessments for a signed-in family who already has Atlas.
export function AtlasStatus() {
  const [atlas, setAtlas] = useState<string | null>(null);
  useEffect(() => {
    fetch("/api/family/summary", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((s: Summary | null) => setAtlas(s?.atlas && s.atlas !== "none" ? s.atlas : null))
      .catch(() => null);
  }, []);
  if (!atlas) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, background: "#effcd2", color: "#1e174d", borderRadius: 14, padding: "12px 16px", fontWeight: 700 }}>
      <span>Your Atlas: {atlas === "started" ? "Started" : "Ready to Start"}</span>
      <a href={`${DASHBOARD}/atlas`} style={{ background: "#1e174d", color: "#fff", borderRadius: 10, padding: "8px 14px", fontWeight: 800 }}>Open My Atlas</a>
    </div>
  );
}
