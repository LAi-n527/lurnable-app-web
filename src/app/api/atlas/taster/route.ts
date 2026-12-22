import { NextResponse } from "next/server";

// The free first step ("What Kind of Work Fits Me?"). Questions and the card come from lurnable.ai
// (Atlas hand-over, section 4); no scoring runs here and nothing is stored.
// A hidden field and a per-visitor limit sit in front of it, as the hand-over asks.
const ATLAS_BASE = process.env.ATLAS_API_BASE ?? "https://lurnable.ai";
const COUNTRIES = new Set(["UK", "India", "UAE"]);
const LIMIT = 20; // card requests per visitor per hour (per server instance)
const hits = new Map<string, { n: number; t: number }>();

function visitor(req: Request) {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
}

function allowed(id: string) {
  const now = Date.now();
  const h = hits.get(id);
  if (!h || now - h.t > 3_600_000) { hits.set(id, { n: 1, t: now }); return true; }
  h.n += 1;
  return h.n <= LIMIT;
}

export async function GET(req: Request) {
  const secret = (process.env.ATLAS_APP_SECRET ?? process.env.ATLAS_APP_SECRE);
  if (!secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const country = new URL(req.url).searchParams.get("country") ?? "UK";
  if (!COUNTRIES.has(country)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const r = await fetch(`${ATLAS_BASE}/api/atlas/taster?country=${country}`, { headers: { Authorization: `Bearer ${secret}` }, cache: "no-store" });
  if (!r.ok) return NextResponse.json({ error: "upstream" }, { status: 502 });
  return NextResponse.json(await r.json());
}

export async function POST(req: Request) {
  const secret = (process.env.ATLAS_APP_SECRET ?? process.env.ATLAS_APP_SECRE);
  if (!secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  let body: { answers?: Record<string, unknown>; country?: string; website?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "bad_request" }, { status: 400 }); }
  if (body.website) return NextResponse.json({ card: null }); // the hidden field was filled: not a person
  if (!allowed(visitor(req))) return NextResponse.json({ error: "too_many" }, { status: 429 });
  const country = COUNTRIES.has(String(body.country)) ? String(body.country) : "UK";
  const answers: Record<string, number> = {};
  for (const [k, v] of Object.entries(body.answers ?? {})) {
    const n = Number(v);
    if (/^[\w-]{1,64}$/.test(k) && Number.isInteger(n) && n >= 1 && n <= 10) answers[k] = n;
  }
  if (Object.keys(answers).length === 0 || Object.keys(answers).length > 60) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const r = await fetch(`${ATLAS_BASE}/api/atlas/taster`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
    body: JSON.stringify({ answers, country }),
    cache: "no-store",
  });
  if (!r.ok) return NextResponse.json({ error: "upstream" }, { status: 502 });
  return NextResponse.json(await r.json());
}
