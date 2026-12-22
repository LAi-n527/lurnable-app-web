// Atlas products on lurnable.ai (confirmed in lurnable.ai PR 457, 22 Dec 2026).
// Buy buttons send `product` with no `path`; they go live only when /api/atlas/availability says on_sale.
// Until PR 457 is merged and live, lurnable.app shows the waitlist only.
export const ATLAS_PRODUCTS = {
  atlas: { product: "atlas", name: "Lurnable Atlas", priceGbp: 49 },
  full: { product: "full", name: "Full Atlas", priceGbp: 99 },
} as const;

/** Waitlist `path` values lurnable.ai accepts. */
export type WaitlistPath = "atlas" | "full" | "unsure";
