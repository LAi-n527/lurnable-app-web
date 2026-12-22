import { NextResponse } from "next/server";

// Which Atlas products can be bought right now (lurnable.ai, public, nothing personal).
// Only `products` is passed on: `id`, `name`, `amount_minor`, `currency`, `available`.
// The old `paths` list is no longer used for sales and is dropped here on purpose.
const ATLAS_BASE = process.env.ATLAS_API_BASE ?? "https://lurnable.ai";
const IDS = new Set(["atlas", "full"]);

export const revalidate = 0;

type Product = { id: "atlas" | "full"; name: string; amount_minor: number; currency: string; available: boolean };

export async function GET() {
  let products: Product[] = [];
  try {
    const r = await fetch(`${ATLAS_BASE}/api/atlas/availability`, { next: { revalidate: 60 } });
    if (r.ok) {
      const j = await r.json();
      products = (Array.isArray(j?.products) ? j.products : [])
        .filter((p: Record<string, unknown>) => IDS.has(String(p?.id)))
        .map((p: Record<string, unknown>) => ({
          id: p.id as Product["id"],
          name: String(p.name ?? ""),
          amount_minor: Number(p.amount_minor) || 0,
          currency: String(p.currency ?? "GBP").toUpperCase(),
          available: p.available === true,
        }));
    }
  } catch {
    // Unreachable → nothing is for sale; the page shows the waitlist.
  }
  return NextResponse.json({ products }, { headers: { "Cache-Control": "public, max-age=60" } });
}
