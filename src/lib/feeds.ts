import { ATLAS_FIXED, FEED_VERSION, LICENCE, PROGRAMME_PRICES, type Money } from "@/lib/catalogue";

const ATLAS_BASE = process.env.ATLAS_API_BASE ?? "https://lurnable.ai";

export type SaleState = "on_sale" | "waitlist" | "unknown";
export type AtlasLive = Record<"atlas" | "full", { state: SaleState; prices: Money[]; live: boolean }>;

const list = (p: Record<string, number>): Money[] => Object.entries(p).map(([currency, amount_minor]) => ({ currency, amount_minor }));

/** Atlas sale state and prices from lurnable.ai. If it can't be reached, the state is "unknown", never "on_sale". */
export async function atlasLive(): Promise<AtlasLive> {
  const out: AtlasLive = {
    atlas: { state: "unknown", prices: list(ATLAS_FIXED.atlas), live: false },
    full: { state: "unknown", prices: list(ATLAS_FIXED.full), live: false },
  };
  try {
    const r = await fetch(`${ATLAS_BASE}/api/atlas/availability?country=GB`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) return out;
    const j = await r.json();
    for (const p of Array.isArray(j?.products) ? j.products : []) {
      if (p?.id !== "atlas" && p?.id !== "full") continue;
      const prices = Object.entries((p.prices ?? {}) as Record<string, unknown>)
        .filter(([c, n]) => /^[A-Z]{3}$/.test(c) && Number.isInteger(n) && Number(n) > 0)
        .map(([currency, n]) => ({ currency, amount_minor: Number(n) }));
      const id = p.id as "atlas" | "full";
      out[id] = { state: p.available === true ? "on_sale" : "waitlist", prices: prices.length ? prices : out[id].prices, live: prices.length > 0 };
    }
  } catch { /* unreachable: stays "unknown" */ }
  return out;
}

export const programmePrices = (id: keyof typeof PROGRAMME_PRICES) =>
  PROGRAMME_PRICES[id].map((p) => ({ label: p.label, per: p.per, currency: "GBP", amount_minor: p.amount_minor }));

/** Every feed: the same envelope, open to read from any site, cached for five minutes. */
export function feed(items: unknown[], extra: Record<string, unknown> = {}) {
  return Response.json(
    { version: FEED_VERSION, generated_at: new Date().toISOString(), total: items.length, licence: LICENCE, ...extra, items },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600", "X-Robots-Tag": "noindex" } },
  );
}
