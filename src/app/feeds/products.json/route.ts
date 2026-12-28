import { CATALOGUE_UPDATED, PRODUCTS, STAGES } from "@/lib/catalogue";
import { feed } from "@/lib/feeds";

// Lurnable Atlas and the advisory programmes. Prices are in /feeds/pricing.json, sale state in /feeds/availability.json.
export const dynamic = "force-dynamic";
export const GET = () => feed(PRODUCTS, { catalogue_updated: CATALOGUE_UPDATED, stages: STAGES });
