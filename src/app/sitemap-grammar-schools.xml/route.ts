// Grammar school sitemap (29 Dec 2026). Every school profile and tool page now in the new design, plus the
// old app's region, qualification and route pages it still serves. Read-only; rebuilt daily.
import { grammarSchools } from "@/lib/schoolsData";

export const revalidate = 86400;
const BASE = "https://lurnable.app";
const SRC = (process.env.OLD_APP_ORIGIN || "").replace(/\/$/, "");
const SECRET = process.env.ORIGIN_SECRET || "";
const FIXED = ["/grammar-schools", "/grammar-schools/search", "/grammar-schools/admissions-route-finder", "/grammar-schools/compare"];

async function oldPages(): Promise<string[]> {
  if (!SRC) return [];
  try {
    const r = await fetch(SRC + "/sitemap-grammar-schools.xml", { headers: SECRET ? { "x-origin-secret": SECRET } : {}, next: { revalidate: 86400 } });
    if (!r.ok) return [];
    const xml = await r.text();
    return [...xml.matchAll(/<loc>https?:\/\/[^/<]+(\/grammar-schools\/(?:region|qualification|route|methodology)[^<]*)<\/loc>/g)].map((m) => m[1]);
  } catch {
    return [];
  }
}

export async function GET() {
  const [schools, old] = await Promise.all([grammarSchools(), oldPages()]);
  const profiles = (schools || []).filter((s) => /^[a-z0-9-]+-\d{6}$/.test(s.slug)).map((s) => "/grammar-schools/" + s.slug);
  const urls = [...new Set([...FIXED, ...profiles, ...old])];
  const day = new Date().toISOString().slice(0, 10);
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${esc(BASE + u)}</loc><lastmod>${day}</lastmod></url>`).join("\n") + "\n</urlset>\n";
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=86400" } });
}
