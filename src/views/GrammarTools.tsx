// Grammar school tools (29 Dec 2026): the admissions route finder (/grammar-schools/admissions-route-finder) and
// school compare (/grammar-schools/compare). Plain server-side forms, nothing stored. Data: src/lib/schoolsData.ts.
// Route data is still being checked, so these show only each route's name & type and the school's own admissions
// page, never dates or whether a window is open.
import type { Metadata } from "next";
import { grammarSchools, grammarProfile, show, type GProfile, type Metric } from "@/lib/schoolsData";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

const BASE = "https://lurnable.app";
const BAND = { t: "Planning Secondary School?", d: "UCP Helps Families Plan Subjects, Schools & Careers From Age 11, With an Advisor.", prog: "ucp" };
type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v || "").trim().slice(0, 160);
const field: React.CSSProperties = { width: "100%", border: "1px solid #d9d6ee", borderRadius: "12px", padding: "12px 14px", font: "16px Figtree,sans-serif", color: H, background: "#fff", boxSizing: "border-box" };
const label = (t: string, el: React.ReactNode) => <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontWeight: 700, color: H, fontSize: "15px" }}>{t}{el}</label>;
const button = (t: string) => <button type="submit" style={{ background: H, color: "#fff", border: 0, borderRadius: "12px", padding: "15px 24px", font: "800 16px Figtree,sans-serif", cursor: "pointer", justifySelf: "start" }}>{t}</button>;
const formBox = (c: React.ReactNode) => <section className="wrap" style={{ paddingTop: "40px" }}><form method="get" style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "14px", alignItems: "end" }}>{c}</form></section>;
const head = (k: string, t: string, sub?: string) => <><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>{k}</div><h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{t}</h2>{sub && <p style={{ margin: "6px 0 0" }}>{sub}</p>}</>;
const out = (h: string, t: string) => <a href={h} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 800, color: "#4f46e5" }}>{t + " →"}</a>;
const check = <section className="wrap" style={{ paddingTop: "30px" }}><div style={{ background: "#fde8e8", borderRadius: "16px", padding: "16px 20px", color: H }}><strong>Check Each School&apos;s Own Page.</strong> Test Dates, Registration Windows & How Places Are Given Change Every Year, & Some Schools Set Their Own Rules Within a Shared Test.</div></section>;
const crumb = (t: string, path: string) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["Grammar Schools", BASE + "/grammar-schools"], [t, BASE + path]])) }} />;
const latest = <T extends { performancePublishable?: boolean; academicYear?: string }>(r?: T[]) => (r || []).filter((x) => x.performancePublishable !== false).sort((a, b) => String(b.academicYear).localeCompare(String(a.academicYear)))[0];
const admissionsPage = (d: GProfile | null) => d?.policyResearch?.verified_current_2027_source_urls?.[0] || d?.website?.canonical_url || "";

/* ---------- Admissions route finder ---------- */
export const routeFinderMetadata: Metadata = { title: { absolute: "Grammar School 11+ Route Finder: How Selection Works in Your Area · Lurnable" }, description: "Pick your council to see its grammar schools, which 11+ route each one uses (a shared test or the school's own) and each school's admissions page.", alternates: { canonical: BASE + "/grammar-schools/admissions-route-finder" } };
export async function RouteFinderPage({ sp }: { sp: SP }) {
  const all = (await grammarSchools()) || [];
  const las = [...new Set(all.map((s) => s.localAuthority))].sort();
  const la = las.includes(one(sp.council)) ? one(sp.council) : "";
  const here = all.filter((s) => s.localAuthority === la).sort((a, b) => a.name.localeCompare(b.name));
  const profiles = await Promise.all(here.map((s) => grammarProfile(s.slug)));
  const routes = [...new Set(here.map((s) => s.selectionRoute))];
  const routesTotal = new Set(all.map((s) => s.selectionRoute)).size;
  return (
    <>
      <Frame crumbs={[["Grammar Schools", "/grammar-schools"], ["Route Finder", ""]]} kicker="England · State Grammar Schools · Free Tool" title="11+ Route Finder" sub="How Selection Works in Your Area"
        lead="Pick Your Council to See Its Grammar Schools, the 11+ Route Each One Uses & Where to Read Its Rules."
        glance={[["Councils With Grammar Schools", String(las.length || "")], ["11+ Routes", String(routesTotal || "")], ["Schools", String(all.length || 163)]]}
        ctas={[["Find a School", "/grammar-schools/search"], ["Compare Schools", "/grammar-schools/compare"]]} band={BAND}>
        {formBox(<>{label("Your Council", <select name="council" defaultValue={la} style={field}><option value="">Choose a Council</option>{las.map((x) => <option key={x}>{x}</option>)}</select>)}{button("Show My Area")}</>)}
        {!la && <section className="wrap" style={{ paddingTop: "30px" }}><p style={{ margin: 0 }}>Not Sure Which Council? It&apos;s the One You Pay Council Tax To. Families Can Also Apply to Grammar Schools in Other Areas.</p></section>}
        {la && <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Your Area", la + ": " + here.length + (here.length === 1 ? " Grammar School" : " Grammar Schools"), routes.length === 1 ? "All of Them Use One Route: " + tc(routes[0]) + "." : "These Schools Use " + routes.length + " Different Routes, So Check Each One.")}
          {routes.map((r, k) => {
            const list = here.map((s, i) => ({ s, d: profiles[i] })).filter((x) => x.s.selectionRoute === r);
            const type = list[0]?.d?.route?.type || list[0]?.s.routeType || "";
            const elsewhere = all.filter((s) => s.selectionRoute === r && s.localAuthority !== la).length;
            return (
              <div key={r} style={{ background: TINT[k % TINT.length], borderRadius: "20px", padding: "20px 22px", marginTop: "16px", color: H }}>
                <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>{tc(type) || "11+ Route"}</div>
                <div style={{ font: "800 22px 'Bricolage Grotesque',sans-serif", marginTop: "4px" }}>{tc(r)}</div>
                {elsewhere > 0 && <p style={{ margin: "4px 0 0", fontSize: "14px" }}>{"Also Used by " + elsewhere + (elsewhere === 1 ? " School" : " Schools") + " in Other Councils."}</p>}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "10px", marginTop: "12px" }}>
                  {list.map(({ s, d }) => { const ap = admissionsPage(d); return (
                    <div key={s.slug} style={{ background: "#fff", borderRadius: "14px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <a href={"/grammar-schools/" + s.slug} style={{ fontWeight: 800, color: H }}>{s.name}</a>
                      <span style={{ fontSize: "13px" }}>{s.town + " · " + s.gender + " · Ages " + s.ageRange}</span>
                      <span style={{ fontSize: "14px", display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "4px" }}><a href={"/grammar-schools/" + s.slug} style={{ fontWeight: 800, color: "#4f46e5" }}>School Profile →</a>{ap && out(ap, "Admissions Page")}</span>
                    </div>); })}
                </div>
              </div>
            );
          })}
        </section>}
        {check}
        <section className="wrap" style={{ paddingTop: "18px" }}><p style={{ fontSize: "13px", margin: 0 }}>Sources: DfE Get Information About Schools & Each School&apos;s Published Admissions Information, Compiled by Lurnable. Lurnable Does Not Rank Schools.</p></section>
      </Frame>
      {crumb("Route Finder", "/grammar-schools/admissions-route-finder")}
    </>
  );
}

/* ---------- Compare ---------- */
export const compareMetadata: Metadata = { title: { absolute: "Compare Grammar Schools Side by Side: Results & Selection · Lurnable" }, description: "Compare up to three grammar schools in England: how each selects, GCSE & A level results and where students go next, from DfE data.", alternates: { canonical: BASE + "/grammar-schools/compare" } };
export async function GrammarComparePage({ sp }: { sp: SP }) {
  const all = ((await grammarSchools()) || []).slice().sort((a, b) => a.name.localeCompare(b.name));
  const picked = [one(sp.a), one(sp.b), one(sp.c)].filter((s) => /^[a-z0-9-]+-\d{6}$/.test(s));
  const got = (await Promise.all(picked.map((s) => grammarProfile(s)))).filter((x): x is GProfile => !!x);
  const pick = (n: string, v: string) => <select name={n} defaultValue={v} style={field}><option value="">Choose a School</option>{all.map((s) => <option key={s.slug} value={s.slug}>{s.name + " (" + s.town + ")"}</option>)}</select>;
  const k4 = (d: GProfile, k: string) => { const r = latest(d.historical?.ks4); return r ? show(r.metrics[k] as Metric) : ""; };
  const k5 = (d: GProfile, k: string) => { const r = latest(d.historical?.ks5); return r ? show(r.metrics[k] as Metric) : ""; };
  const dest = (d: GProfile) => { const r = (d.destinations?.ks5 || []).slice().sort((a, b) => b.academic_year.localeCompare(a.academic_year))[0]; return r ? show(r.metrics["TOT_HEPER"]) : ""; };
  const yr = (d: GProfile, w: "ks4" | "ks5") => latest(d.historical?.[w])?.academicYear || "";
  const rows: [string, (d: GProfile) => React.ReactNode][] = [
    ["Area", (d) => d.school.town + " · " + d.school.localAuthority],
    ["Pupils & Ages", (d) => d.school.gender + " · " + d.school.ageRange],
    ["How It Selects", (d) => <><strong>{tc(d.route?.name || d.school.selectionRoute)}</strong><br />{tc(d.route?.type || d.school.routeType)}</>],
    ["GCSE Year", (d) => yr(d, "ks4") || "Not Published"],
    ["Attainment 8 Score", (d) => k4(d, "ATT8SCR") || "–"],
    ["Grade 5+ in English & Maths", (d) => k4(d, "PTL2BASICS_95") || "–"],
    ["Entered for the EBacc", (d) => k4(d, "PTEBACC_95") || "–"],
    ["A Level Year", (d) => yr(d, "ks5") || "Not Published"],
    ["Average Points per A Level", (d) => k5(d, "TALLPPE_ALEV_1618") || "–"],
    ["Went on to University", (d) => dest(d) || "–"],
    ["Read the Rules", (d) => { const ap = admissionsPage(d); return <span style={{ display: "flex", flexDirection: "column", gap: "4px" }}><a href={"/grammar-schools/" + d.school.slug} style={{ fontWeight: 800, color: "#4f46e5" }}>School Profile →</a>{ap && out(ap, "Admissions Page")}</span>; }],
  ];
  return (
    <>
      <Frame crumbs={[["Grammar Schools", "/grammar-schools"], ["Compare Schools", ""]]} kicker="England · State Grammar Schools · Free Tool" title="Compare Grammar Schools" sub="Up to Three, Side by Side"
        lead="How Each School Selects, Its Latest GCSE & A Level Results & Where Students Go Next."
        glance={[["Schools", String(all.length || 163)], ["Compare", "Up to 3"], ["Data", "DfE Published"]]}
        ctas={[["Find a School", "/grammar-schools/search"], ["11+ Route Finder", "/grammar-schools/admissions-route-finder"]]} band={BAND}>
        {formBox(<>{label("First School", pick("a", picked[0] || ""))}{label("Second School", pick("b", picked[1] || ""))}{label("Third School (Optional)", pick("c", picked[2] || ""))}{button("Compare")}</>)}
        {got.length < 2 && <section className="wrap" style={{ paddingTop: "30px" }}><p style={{ margin: 0 }}>Choose at Least Two Schools to Compare.</p></section>}
        {got.length >= 2 && <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Side by Side", got.map((d) => d.school.name).join(" vs "))}
          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: got.length * 220 + 170 + "px", fontSize: "15px", color: H }}>
              <thead><tr><th style={{ width: "170px" }} />{got.map((d, k) => <th key={d.school.slug} style={{ textAlign: "left", padding: "12px", background: TINT[k % TINT.length], borderRadius: "12px 12px 0 0", font: "800 17px 'Bricolage Grotesque',sans-serif" }}>{d.school.name}</th>)}</tr></thead>
              <tbody>{rows.map(([t, f]) => <tr key={t} style={{ borderBottom: "1px solid rgba(30,23,77,.1)" }}><td style={{ padding: "12px", fontWeight: 800, verticalAlign: "top" }}>{t}</td>{got.map((d) => <td key={d.school.slug} style={{ padding: "12px", verticalAlign: "top" }}>{f(d)}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p style={{ fontSize: "13px", marginTop: "12px" }}>Past Results Give Context; They Don&apos;t Predict an Offer. A Dash Means the Figure Wasn&apos;t Published.</p>
        </section>}
        {check}
        <section className="wrap" style={{ paddingTop: "18px" }}><p style={{ fontSize: "13px", margin: 0 }}>Sources: DfE Get Information About Schools, Key Stage 4 & 16 to 18 Performance Data & Destination Measures, Compiled by Lurnable. Lurnable Does Not Rank Schools.</p></section>
      </Frame>
      {crumb("Compare Schools", "/grammar-schools/compare")}
    </>
  );
}
