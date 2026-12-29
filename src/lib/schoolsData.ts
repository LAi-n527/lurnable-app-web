// Grammar school & post-16 provider data, read at request time from the old app's public APIs (read-only,
// cached a day). DfE figures as published; nothing is written back.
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
export type Metric = { display?: string; raw_value?: string; value?: number | null; numeric_value?: number | null };
export type GSchool = { urn: string; slug: string; name: string; town: string; localAuthority: string; region: string; gender: string; ageRange: string; hasSixthForm: boolean; selectionRoute: string; routeType: string; website: string };
export type GProfile = {
  school: GSchool;
  identity: { establishment_type?: string; religious_character?: string; boarding?: string };
  website?: { canonical_url?: string };
  route?: { name: string; type: string; deadline?: string; editorialNote?: string; snapshotDate?: string };
  subjectEntries?: { academicYear: string; qualification: string; subject: string; numericExamCount: number | null }[];
  historical?: { ks4?: { academicYear: string; performancePublishable: boolean; metrics: Record<string, Metric> }[]; ks5?: { academicYear: string; performancePublishable: boolean; metrics: Record<string, Metric> }[] };
  destinations?: { ks5?: { academic_year: string; metrics: Record<string, Metric> }[] };
  policyResearch?: { verified_current_2027_source_urls?: string[] };
  sources?: { title: string; canonical_url?: string; url: string }[];
};
export type PRelease = { academicYear: string; performancePublishable: boolean; outcomes: Record<string, Metric>; destinations: Record<string, Metric> };
export type PProvider = {
  provider: { urn: string; name: string; localAuthority: string; town: string | null; postcode: string | null; providerType: string; ageRange: string; gender: string; historicStatus: string; latestIdentityYear: string; qualificationModel: string | null };
  identity: { location: string };
  releases: PRelease[];
  verifyNow: string[];
  meta: { source: Record<string, { name: string; url: string }>; lastUpdated?: string };
};
const urnSlug = (s: string) => /^[a-z0-9-]{3,160}-\d{6}$/.test(s);
export const grammarProfile = (slug: string) => (urnSlug(slug) ? get<GProfile>("/api/grammar/schools/" + slug).then((j) => (j && j.school ? j : null)) : Promise.resolve(null));
export async function grammarSchools() {
  const one = await get<{ schools: GSchool[]; pagination: { pages: number } }>("/api/grammar/schools?limit=100&page=1");
  if (!one || !one.schools) return null;
  const rest = await Promise.all(Array.from({ length: Math.max(0, Math.min(one.pagination?.pages || 1, 5) - 1) }, (_, k) => get<{ schools: GSchool[] }>("/api/grammar/schools?limit=100&page=" + (k + 2))));
  return [...one.schools, ...rest.flatMap((r) => r?.schools || [])];
}
export const post16Provider = (urn: string) => (/^\d{5,7}$/.test(urn) ? get<PProvider>("/api/post16/providers/" + urn).then((j) => (j && j.provider ? j : null)) : Promise.resolve(null));
// DfE codes such as NE, SUPP, NA, x mean "not published".
export const show = (m?: Metric) => { const v = m?.display ?? m?.raw_value; return !v || /^(NE|NA|SUPP|NP|x|z|c|LOWCOV)$/i.test(v) ? "" : v; };
