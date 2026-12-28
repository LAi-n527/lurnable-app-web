import { CATALOGUE_UPDATED, FREE_STEP, STAGES, TOOLS, TOPICS } from "@/lib/catalogue";
import { feed } from "@/lib/feeds";

// The free tools on /games, plus the free first step of Atlas. Feature only those with recommend: true.
export const dynamic = "force-dynamic";
export const GET = () => feed([FREE_STEP, ...TOOLS], { catalogue_updated: CATALOGUE_UPDATED, stages: STAGES, topics: TOPICS });
