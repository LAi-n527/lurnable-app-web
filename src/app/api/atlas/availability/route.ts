import { NextResponse } from "next/server";

// Which Atlas products can be bought right now, and at what local price (lurnable.ai, public, nothing personal).
// Prices are fixed local amounts set on lurnable.ai (founder, 24 Dec 2026): UK → GBP, India → INR, UAE → AED,
// euro area → EUR, everywhere else → USD. We pass the visitor's country (Vercel's location header) so the
// price shown is the price charged. Passed on: `id`, `name`, `amount_minor`, `currency`, `available`, `local`.
const ATLAS_BASE = process.env.ATLAS_API_BASE ?? "https://lurnable.ai";
const IDS = new Set(["atlas", "full"]);

export const dynamic = "force-dynamic";

type Money = { amount_minor: number; currency: string };
type Product = { id: "atlas" | "full"; name: string; amount_minor: number; currency: string; available: boolean; local: Money };

const money = (m: unknown, fallback: Money): Money => {
  const o = m as Record<string, unknown> | null;
  const amount = Number(o?.amount_minor);
  const cur = String(o?.currency ?? "").toUpperCase();
  return amount > 0 && /^[A-Z]{3}$/.test(cur) ? { amount_minor: amount, currency: cur } : fallback;
};

export async function GET(req: Request) {
  const country = (req.headers.get("x-vercel-ip-country") ?? "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2);
  let products: Product[] = [];
  try {
    const q = country ? `?country=${country}` : "";
    const r = await fetch(`${ATLAS_BASE}/api/atlas/availability${q}`, { next: { revalidate: 60 } });
    if (r.ok) {
      const j = await r.json();
      products = (Array.isArray(j?.products) ? j.products : [])
        .filter((p: Record<string, unknown>) => IDS.has(String(p?.id)))
        .map((p: Record<string, unknown>) => {
          const base = { amount_minor: Number(p.amount_minor) || 0, currency: String(p.currency ?? "GBP").toUpperCase() };
          return {
            id: p.id as Product["id"],
            name: String(p.name ?? ""),
            ...base,
            available: p.available === true,
            local: money(p.local, base), // before lurnable.ai sends `local`, this is the GBP price
          };
        });
    }
  } catch {
    // Unreachable → nothing is for sale; the page shows the waitlist.
  }
  const currency = products[0]?.local.currency ?? "GBP";
  // Varies by visitor country, so it must not be shared from a cache.
  return NextResponse.json({ products, currency }, { headers: { "Cache-Control": "private, max-age=60" } });
}
