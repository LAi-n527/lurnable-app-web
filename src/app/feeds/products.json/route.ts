import { APPROVED_CLAIMS, CATALOGUE_UPDATED, PRODUCTS, STAGES, TOPICS } from "@/lib/catalogue";
import { feed } from "@/lib/feeds";

// Lurnable Atlas and the advisory programmes. Prices are in /feeds/pricing.json, sale state in /feeds/availability.json.
export const dynamic = "force-dynamic";
export const GET = () => feed(PRODUCTS, { catalogue_updated: CATALOGUE_UPDATED, stages: STAGES, topics: TOPICS, approved_claims: APPROVED_CLAIMS });
