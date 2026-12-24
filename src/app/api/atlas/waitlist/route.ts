import { NextResponse } from "next/server";

// Forwards a waitlist sign-up to lurnable.ai, which keeps the list (Atlas hand-over, section 4).
// ATLAS_APP_SECRET is set in Vercel's environment settings, never in this repo.
const ATLAS_BASE = process.env.ATLAS_API_BASE ?? "https://lurnable.ai";
const WHO = new Set(["parent", "student_13_plus", "student_18_plus"]);
// lurnable.ai PR 457: the waitlist path is "atlas", "full" or "unsure".
const PATHS = new Set(["atlas", "full", "unsure"]);

export async function POST(req: Request) {
  const secret = (process.env.ATLAS_APP_SECRET ?? process.env.ATLAS_APP_SECRE);
  if (!secret) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  const email = String(body.email ?? "").trim().toLowerCase();
  const who = String(body.who ?? "parent");
  const path = String(body.path ?? "unsure");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !WHO.has(who) || !PATHS.has(path) || body.consent !== true) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const r = await fetch(`${ATLAS_BASE}/api/atlas/waitlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
    body: JSON.stringify({ email, who, path, consent: true }),
    cache: "no-store",
  });
  if (!r.ok) return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
