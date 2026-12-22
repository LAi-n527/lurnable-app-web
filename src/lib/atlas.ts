// Atlas products on lurnable.ai. Prices and whether each can be bought come live from
// lurnable.ai's /api/atlas/availability (see src/app/api/atlas/availability). Buy shows for a
// product only when `available` is true; otherwise Join the Waitlist. Checkout sends only `product`.
export const ATLAS_PRODUCTS = {
  atlas: { product: "atlas", name: "Lurnable Atlas", priceGbp: 49 },
  full: { product: "full", name: "Full Atlas", priceGbp: 99 },
} as const;

/** Waitlist `path` values lurnable.ai accepts (waitlist only; not used for sales). */
export type WaitlistPath = "atlas" | "full" | "unsure";
