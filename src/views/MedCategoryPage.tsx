// Medical school category pages (29 Dec 2026): replace the old app's /medical-schools/<category> lists
// (London, Scotland, Wales, Northern Ireland, Graduate Entry, Gateway, 4/5/6-Year). Data: src/lib/medSchools.ts.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { MED_SCHOOLS, type MedCourse, type MedSchool } from "@/lib/medSchools";
import { Frame, H, TINT, ld, tests, interview, yrs, ctype } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

type Cat = { name: string; title: string; kicker: string; lead: string; pick: (s: MedSchool, c: MedCourse) => boolean };
export const CATS: Record<string, Cat> = {
  london: { name: "London", title: "Medical Schools in London", kicker: "UK Medicine · London", lead: "Every Medicine Course in London for 2027 Entry.", pick: (s) => s.london },
  scotland: { name: "Scotland", title: "Medical Schools in Scotland", kicker: "UK Medicine · Scotland", lead: "Every Medicine Course in Scotland for 2027 Entry.", pick: (s) => s.nation === "Scotland" },
  wales: { name: "Wales", title: "Medical Schools in Wales", kicker: "UK Medicine · Wales", lead: "Every Medicine Course in Wales for 2027 Entry.", pick: (s) => s.nation === "Wales" },
  "northern-ireland": { name: "Northern Ireland", title: "Medical Schools in Northern Ireland", kicker: "UK Medicine · Northern Ireland", lead: "Every Medicine Course in Northern Ireland for 2027 Entry.", pick: (s) => s.nation === "Northern Ireland" },
  "graduate-entry": { name: "Graduate Entry", title: "Graduate Entry Medicine", kicker: "UK Medicine · For Graduates", lead: "Shorter Medicine Courses for Students Who Already Have a Degree.", pick: (_, c) => c.type === "Graduate Entry" },
  gateway: { name: "Gateway & Foundation", title: "Gateway & Foundation Year Medicine", kicker: "UK Medicine · Extra Year", lead: "Courses With an Extra Starting Year, Often for Widening Access.", pick: (_, c) => c.type === "Gateway/Foundation" },
  "4-year": { name: "4-Year Courses", title: "4-Year Medicine Courses", kicker: "UK Medicine · 4 Years", lead: "Every 4-Year Medicine Course for 2027 Entry.", pick: (_, c) => c.years === 4 },
  "5-year": { name: "5-Year Courses", title: "5-Year Medicine Courses", kicker: "UK Medicine · 5 Years", lead: "Every 5-Year Medicine Course for 2027 Entry.", pick: (_, c) => c.years === 5 },
  "6-year": { name: "6-Year Courses", title: "6-Year Medicine Courses", kicker: "UK Medicine · 6 Years", lead: "Every 6-Year Medicine Course for 2027 Entry, Most With an Intercalated Degree.", pick: (_, c) => c.years === 6 },
};

export function categoryPage(key: string) {
  const k = CATS[key];
  const rows = MED_SCHOOLS.flatMap((s) => s.courses.filter((c) => k.pick(s, c)).map((c) => ({ s, c })));
  const schools = new Set(rows.map((r) => r.s.slug)).size;
  const ucat = rows.filter((r) => /UCAT/.test(r.c.tests)).length;
  const path = "/medical-schools/" + key;
  const metadata: Metadata = withSeo({
    title: { absolute: k.title + " 2027: Every Course & Test · Lurnable" },
    description: k.title + " for 2027 entry: " + rows.length + " courses at " + schools + " universities, with the admissions test & interview style for each.",
    alternates: { canonical: "https://lurnable.app" + path },
  });
  const others = Object.entries(CATS).filter(([x]) => x !== key);
  function Page() {
    return (
      <>
        <Frame crumbs={[["Medical Schools", "/medical-schools"], [k.name, ""]]} kicker={k.kicker} title={k.title} sub="2027 Entry" lead={k.lead}
          glance={[["Courses", String(rows.length)], ["Universities", String(schools)], ["Use the UCAT", ucat + " of " + rows.length]]}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Courses</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{rows.length + " Courses for 2027"}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px", marginTop: "16px" }}>
              {rows.map(({ s, c }, i) => (
                <a key={s.slug + c.slug} href={"/medical-schools/" + s.slug + "/" + c.slug} style={{ background: TINT[i % TINT.length], borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ font: "800 19px 'Bricolage Grotesque',sans-serif", color: H }}>{s.name}</span>
                  <span style={{ fontSize: "15px", color: H }}>{c.title + (c.code ? " (" + c.code + ")" : "") + " · " + yrs(c.years)}</span>
                  <span style={{ fontSize: "14px" }}>{ctype(c.type) + " · Test: " + tests(c) + " · Interview: " + interview(c)}</span>
                </a>
              ))}
            </div>
          </section>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Browse</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>More Ways to Browse</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "16px" }}>
              {others.map(([x, o]) => <a key={x} href={"/medical-schools/" + x} style={{ background: "#eef0ff", color: H, borderRadius: "99px", padding: "10px 16px", fontWeight: 700 }}>{o.name}</a>)}
            </div>
          </section>
          <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Source: Medical Schools Council Course List for Autumn 2027 Entry. Always Confirm Entry Rules With Each University."}</p></section>
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Medical Schools", "https://lurnable.app/medical-schools"], [k.title, "https://lurnable.app" + path]])) }} />
      </>
    );
  }
  return { metadata, Page };
}
