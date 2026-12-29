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
export const CUET_RESERVED = new Set(["university", "universities", "subjects", "subject", "family", "families", "compare", "check-eligibility", "papers", "paper", "state", "states", "type", "types", "course", "courses", "programme", "programmes", "guide", "guides", "faq", "news", "search"]);
