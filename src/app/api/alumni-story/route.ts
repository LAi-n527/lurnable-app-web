import { NextResponse } from "next/server";

// "Your Lurnable Story" (lurnable.app/alumni): forwards each response to lurnable.ai, which keeps it,
// matches the country from our records on its own server, emails the founder a copy and holds it for
// her approval. ATLAS_APP_SECRET is set in Vercel's environment settings, never in this repo.
const BASE = process.env.ATLAS_API_BASE ?? "https://lurnable.ai";

export async function POST(req: Request) {
  const secret = process.env.ATLAS_APP_SECRET ?? process.env.ATLAS_APP_SECRE;
  if (!secret) return NextResponse.json({ ok: false, error: "We couldn't send that just now. Please try again later." }, { status: 503 });
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 400 });
  }
  // A filled hidden field means a bot: answer as if it worked, send nothing.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
  const keys = ["role", "full_name", "email", "under_18", "parent_name", "parent_email", "parent_consent", "rating", "recommend", "helped", "better", "now_where", "share", "join_network", "privacy_ack", "is_test"];
  const clean = Object.fromEntries(keys.filter((k) => k in body).map((k) => [k, body[k]]));
  const r = await fetch(`${BASE}/api/alumni-story`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
    body: JSON.stringify(clean),
    cache: "no-store",
  }).catch(() => null);
  if (!r) return NextResponse.json({ ok: false, error: "We couldn't send that just now. Please try again." }, { status: 502 });
  const j = (await r.json().catch(() => ({}))) as { error?: string };
  if (!r.ok) return NextResponse.json({ ok: false, error: r.status === 400 && j.error ? j.error : "We couldn't send that just now. Please try again." }, { status: r.status === 400 ? 400 : 502 });
  return NextResponse.json({ ok: true });
}
