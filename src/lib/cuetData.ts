// CUET course & university data, read at request time from the old app's public CUET API (read-only).
// Cached for a day per university, so each page costs at most one call a day. Nothing is written back.
export type CuetInst = { id: string; slug: string; name: string; type: string; cycle: string; lastVerified: string; programmePathwayCount: number; officialSourceUrls: string[] };
export type CuetProg = {
  id: string; slug: string; name: string; degree: string; courseFamily: string; academicYear: string; lastVerified: string;
  cuetPapers: string[]; cuetPaperCodes: number[]; classXiiRequirements: string[]; minimumMarks: number | null; marksMentioned: number[];
  additionalConditions: string[]; officialEligibilityWording: string; sourceUrl: string; sourceCurrentness: string;
};
const SRC = (process.env.OLD_APP_ORIGIN || "https://lurnable.app").replace(/\/$/, "");
const SECRET = process.env.ORIGIN_SECRET || "";

async function get<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(SRC + path, { headers: SECRET ? { "x-origin-secret": SECRET } : {}, next: { revalidate: 86400 } });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
}
export type CuetListProg = CuetProg & { institution: CuetInst };
export type CuetFamily = { family: { name: string; slug: string; pathwayCount: number; institutionCount: number }; papers: string[]; programmes: CuetListProg[] };
export type CuetSubject = { subject: { code: number; name: string; slug: string }; pathwayCount: number; institutionCount: number; relatedPapers: string[]; programmes: CuetListProg[] };
const okSlug = (s: string) => /^[a-z0-9-]{2,120}$/.test(s);
export const cuetFamily = (slug: string) => (okSlug(slug) ? get<CuetFamily>("/api/cuet/families/" + slug).then((j) => (j && j.family ? j : null)) : Promise.resolve(null));
export const cuetSubject = (slug: string) => (okSlug(slug) ? get<CuetSubject>("/api/cuet/subjects/" + slug).then((j) => (j && j.subject ? j : null)) : Promise.resolve(null));
type InstPage = { institutions: CuetInst[]; filters: { families: string[] }; pagination: { pages: number } };
// The API returns at most 100 a page, so read every page.
export async function cuetInstitutions() {
  const first = await get<InstPage>("/api/cuet/institutions?limit=100&page=1");
  if (!first || !first.institutions) return null;
  const rest = await Promise.all(Array.from({ length: Math.max(0, Math.min(first.pagination?.pages || 1, 20) - 1) }, (_, k) => get<InstPage>("/api/cuet/institutions?limit=100&page=" + (k + 2))));
  return { institutions: [...first.institutions, ...rest.flatMap((r) => r?.institutions || [])], filters: first.filters };
}
// "Commerce & Finance" → "commerce-and-finance"; "Biology / Biological Science" → "biology-biological-science"
export const cuetSlug = (s: string) => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function cuetUniversity(slug: string): Promise<{ institution: CuetInst; programmes: CuetProg[] } | null> {
  if (!/^[a-z0-9-]{2,160}$/.test(slug)) return null;
  try {
    const r = await fetch(SRC + "/api/cuet/institutions/" + slug, { headers: SECRET ? { "x-origin-secret": SECRET } : {}, next: { revalidate: 86400 } });
    if (!r.ok) return null;
    const j = await r.json();
    return j && j.institution ? j : null;
  } catch {
    return null;
  }
}

// Old app pages under /cuet/<word>/<x> that are not a university + course (left to the old app).
export const CUET_RESERVED = new Set(["university", "universities", "subjects", "subject", "family", "families", "compare", "check-eligibility", "paper-planner", "papers", "paper", "state", "states", "type", "types", "course", "courses", "programme", "programmes", "guide", "guides", "faq", "news", "search"]);

// Programme search (finder & paper planner). At most 100 a page; cached daily per query.
type ProgPage = { programmes: CuetListProg[]; pagination: { total: number; pages: number }; families: string[] };
export async function cuetProgrammes(o: { search?: string; family?: string; pages?: number }) {
  const q = (page: number) => "/api/cuet/programmes?limit=100&page=" + page + (o.search ? "&search=" + encodeURIComponent(o.search.slice(0, 60)) : "") + (o.family ? "&family=" + encodeURIComponent(o.family) : "");
  const first = await get<ProgPage>(q(1));
  if (!first || !first.programmes) return null;
  const n = Math.max(0, Math.min(first.pagination?.pages || 1, o.pages || 1) - 1);
  const rest = await Promise.all(Array.from({ length: n }, (_, k) => get<ProgPage>(q(k + 2))));
  return { programmes: [...first.programmes, ...rest.flatMap((r) => r?.programmes || [])], total: first.pagination?.total || 0, families: first.families || [] };
}
