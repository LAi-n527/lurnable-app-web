import { NextResponse } from "next/server";

// Starts an Atlas checkout on lurnable.ai (POST /api/atlas/checkout with ATLAS_APP_SECRET).
// The buyer must be signed in with Google on lurnable.app. That sign-in lives in the old app, which
// this site reaches at OLD_APP_ORIGIN after switch-over: we ask its /api/auth/user who the visitor is,
// forwarding only their cookies. Not signed in → we return the Google sign-in address to send them to.
const ATLAS_BASE = process.env.ATLAS_API_BASE ?? "https://lurnable.ai";
const OLD_APP = (process.env.OLD_APP_ORIGIN || "").replace(/\/$/, "");
const SITE = "https://lurnable.app";
const PRODUCTS = new Set(["atlas", "full"]);

export const dynamic = "force-dynamic";

async function signedInUser(req: Request): Promise<{ email: string; name: string } | null> {
  const cookie = req.headers.get("cookie");
  if (!OLD_APP || !cookie) return null;
  try {
    const r = await fetch(`${OLD_APP}/api/auth/user`, { headers: { cookie, accept: "application/json", ...(process.env.ORIGIN_SECRET ? { "x-origin-secret": process.env.ORIGIN_SECRET } : {}) }, cache: "no-store" });
    if (!r.ok) return null;
    const u = await r.json();
    const email = String(u?.email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
    return { email, name: [u?.firstName, u?.lastName].filter(Boolean).join(" ").slice(0, 120) };
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const secret = process.env.ATLAS_APP_SECRET ?? process.env.ATLAS_APP_SECRE;
  if (!secret) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  let body: { product?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "bad_request" }, { status: 400 }); }
  const product = String(body.product ?? "");
  if (!PRODUCTS.has(product)) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const user = await signedInUser(req);
  if (!user) {
    // After Google sign-in the old app sends the visitor back here, and the page resumes the purchase.
    const back = `/career-assessments?buy=${product}#price`;
    return NextResponse.json({ signin_url: `/api/auth/google?redirect=${encodeURIComponent(back)}` }, { status: 401 });
  }

  // lurnable.ai charges the fixed local price for this country (GBP, INR, AED, EUR, else USD).
  const country = (req.headers.get("x-vercel-ip-country") ?? "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2);
  const r = await fetch(`${ATLAS_BASE}/api/atlas/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${secret}` },
    body: JSON.stringify({
      product,
      ...(country ? { country } : {}),
      buyer: user.name ? user : { email: user.email },
      return_url: `${SITE}/career-assessments?bought=${product}#price`,
      cancel_url: `${SITE}/career-assessments#price`,
    }),
    cache: "no-store",
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j?.checkout_url) return NextResponse.json({ error: "upstream" }, { status: 502 });
  return NextResponse.json({ checkout_url: j.checkout_url });
}
