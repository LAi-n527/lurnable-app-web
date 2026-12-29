// Grammar school profiles (/grammar-schools/<name-urn>), the grammar school list (/grammar-schools/search) and
// post-16 provider profiles (/post-16/provider/<urn>) in the new design (29 Dec 2026). Data: src/lib/schoolsData.ts.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { grammarProfile, grammarSchools, post16Provider, show, type Metric } from "@/lib/schoolsData";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";

const BASE = "https://lurnable.app";
const card = (bg: string, c: string, t: string, body: React.ReactNode) => <div style={{ background: bg, borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: c }}>{t}</div><div style={{ fontSize: "16px", marginTop: "8px", color: H }}>{body}</div></div>;
const stat = (label: string, v: string) => v ? <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "6px 0", borderBottom: "1px solid rgba(30,23,77,.1)" }}><span>{label}</span><strong>{v}</strong></div> : null;
const latest = <T extends { performancePublishable?: boolean; academicYear?: string }>(rows?: T[]) => (rows || []).filter((r) => r.performancePublishable !== false).sort((a, b) => String(b.academicYear).localeCompare(String(a.academicYear)))[0];
const GS_BAND = { t: "Planning Secondary School?", d: "UCP Helps Families Plan Subjects, Schools & Careers From Age 11, With an Advisor.", prog: "ucp" };
const P16_BAND = { t: "Choosing After GCSEs?", d: "UCP Helps Students Match Subjects & Routes to the Careers They Want, With an Advisor.", prog: "ucp" };
const link = (h: string, t: string) => <a href={h} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "10px", marginRight: "16px", fontWeight: 800, color: "#4f46e5" }}>{t + " →"}</a>;

/* ---------- Grammar school profile ---------- */
export async function grammarMetadata(slug: string): Promise<Metadata> {
  const d = await grammarProfile(slug);
  if (!d) return {};
  const s = d.school;
  return { title: { absolute: s.name + ", " + s.town + ": Grammar School Admissions & Results · Lurnable" }, description: s.name + " (" + s.gender + ", " + s.ageRange + ", " + s.localAuthority + "): how selection works, GCSE & A level results & where students go next, from DfE data.", alternates: { canonical: BASE + "/grammar-schools/" + slug } };
}
export async function GrammarProfile({ slug }: { slug: string }) {
  const d = await grammarProfile(slug);
  if (!d) notFound();
  const s = d.school, ks4 = latest(d.historical?.ks4), ks5 = latest(d.historical?.ks5);
  const dest = (d.destinations?.ks5 || []).slice().sort((a, b) => b.academic_year.localeCompare(a.academic_year))[0];
  const subjYear = (d.subjectEntries || []).map((e) => e.academicYear).sort().pop();
  const subjects = (d.subjectEntries || []).filter((e) => e.academicYear === subjYear && /A level/i.test(e.qualification) && !/AS level/i.test(e.qualification) && (e.numericExamCount || 0) > 0).sort((a, b) => (b.numericExamCount || 0) - (a.numericExamCount || 0));
  const admissions = d.policyResearch?.verified_current_2027_source_urls?.[0];
  const site = d.website?.canonical_url || s.website;
  const m4 = (k: string) => show(ks4?.metrics[k] as Metric);
  return (
    <>
      <Frame crumbs={[["Grammar Schools", "/grammar-schools"], ["All Schools", "/grammar-schools/search"], [s.name, ""]]} kicker={"Grammar School · " + s.localAuthority} title={s.name} sub={s.town === s.region ? s.town : s.town + ", " + s.region}
        lead="How Selection Works, Past Results & Where Students Go Next."
        glance={[["Pupils", s.gender], ["Ages", s.ageRange], ["Sixth Form", s.hasSixthForm ? "Yes" : "No"], ["Type", d.identity.establishment_type || "State Grammar"]]}
        ctas={[["Find Another School", "/grammar-schools/search"], ["How the 11+ Works", "/grammar-schools"]]} band={GS_BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
            {card("#eef0ff", "#4f46e5", "How Selection Works", <><p style={{ margin: 0, fontWeight: 700 }}>{d.route?.name || s.selectionRoute}</p><p style={{ margin: "6px 0 0" }}>{(d.route?.type || s.routeType) + (d.route?.deadline ? " · Registration: " + d.route.deadline : "")}</p>{d.route?.editorialNote && <p style={{ margin: "6px 0 0", fontSize: "14px" }}>{d.route.editorialNote}</p>}</>)}
            {card("#effcd2", "#3d5a00", "GCSE Results" + (ks4 ? " " + ks4.academicYear : ""), ks4 ? <>{stat("Attainment 8 Score", m4("ATT8SCR"))}{stat("Grade 5+ in English & Maths", m4("PTL2BASICS_95"))}{stat("Entered for the EBacc", m4("PTEBACC_95"))}{stat("Progress 8", m4("P8MEA"))}</> : <p style={{ margin: 0 }}>Not Published.</p>)}
            {card("#fef6e1", "#8a5a00", "Sixth Form" + (ks5 ? " " + ks5.academicYear : ""), ks5 || dest ? <>{stat("Average Points per A Level", show(ks5?.metrics["TALLPPE_ALEV_1618"]))}{stat("A Level Students", show(ks5?.metrics["TALLPUP_ALEV_1618"]))}{stat("Went on to University" + (dest ? " (" + dest.academic_year + ")" : ""), show(dest?.metrics["TOT_HEPER"]))}</> : <p style={{ margin: 0 }}>No Sixth Form Data Published.</p>)}
          </div>
        </section>
        {subjects.length > 0 && <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Sixth Form Subjects</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{"A Level Entries in " + subjYear}</h2>
          <p style={{ margin: "6px 0 0" }}>Past Entries Don&apos;t Prove a Subject Is Offered Now: Check With the School.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px" }}>{subjects.slice(0, 24).map((e, i) => <span key={e.subject} style={{ background: TINT[i % TINT.length], color: H, borderRadius: "99px", padding: "8px 14px", fontWeight: 700, fontSize: "14px" }}>{e.subject + " · " + e.numericExamCount}</span>)}</div>
        </section>}
        <section className="wrap" style={{ paddingTop: "40px" }}>
          {card("#fde8e8", "#8a1c1c", "Check With the School", <><p style={{ margin: 0 }}>Test Dates, Entry Rules & How Places Are Given Change Every Year. Read the School&apos;s 2027 Admissions Page Before You Register.</p>{admissions && link(admissions, "2027 Admissions Page")}{site && link(site, "School Website")}</>)}
        </section>
        <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Sources: " + (d.sources || []).map((x) => x.title).join(", ") + " (Department for Education), Compiled by Lurnable. Past Results Give Context; They Don't Predict an Offer."}</p></section>
      </Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["Grammar Schools", BASE + "/grammar-schools"], [s.name, BASE + "/grammar-schools/" + slug]])) }} />
    </>
  );
}

/* ---------- Grammar school list ---------- */
export const grammarSearchMetadata: Metadata = { title: { absolute: "All 163 Grammar Schools in England, by Region · Lurnable" }, description: "Every state grammar school in England, grouped by region, with each school's area, pupils & selection route.", alternates: { canonical: BASE + "/grammar-schools/search" } };
export async function GrammarSearch() {
  const all = await grammarSchools();
  if (!all) notFound();
  const regions = [...new Set(all.map((s) => s.region))].sort();
  return (
    <>
      <Frame crumbs={[["Grammar Schools", "/grammar-schools"], ["All Schools", ""]]} kicker="England · State Grammar Schools" title="Find a Grammar School" sub={all.length + " Schools, by Region"}
        lead="Open a School to See How It Selects, Its Past Results & Where Students Go Next."
        glance={[["Schools", String(all.length)], ["Regions", String(regions.length)], ["With a Sixth Form", String(all.filter((s) => s.hasSixthForm).length)]]}
        ctas={[["How the 11+ Works", "/grammar-schools"], ["Options After GCSEs", "/post-16"]]} band={GS_BAND}>
        <section className="wrap" style={{ paddingTop: "30px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>{regions.map((r) => <a key={r} href={"#" + r.toLowerCase().replace(/[^a-z]+/g, "-")} style={{ background: "#eef0ff", color: H, borderRadius: "99px", padding: "8px 14px", fontWeight: 700, fontSize: "14px" }}>{r}</a>)}</div>
        </section>
        {regions.map((r) => {
          const list = all.filter((s) => s.region === r).sort((a, b) => a.localAuthority.localeCompare(b.localAuthority) || a.name.localeCompare(b.name));
          return (
            <section key={r} id={r.toLowerCase().replace(/[^a-z]+/g, "-")} className="wrap" style={{ paddingTop: "40px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 800 }}>{r + ": " + list.length}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "10px", marginTop: "14px" }}>
                {list.map((s, k) => <a key={s.slug} href={"/grammar-schools/" + s.slug} style={{ background: TINT[k % TINT.length], borderRadius: "14px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "3px" }}><span style={{ fontWeight: 800, color: H }}>{s.name}</span><span style={{ fontSize: "13px" }}>{s.town + " · " + s.localAuthority + " · " + s.gender}</span><span style={{ fontSize: "13px" }}>{"Selection: " + s.selectionRoute}</span></a>)}
              </div>
            </section>
          );
        })}
        <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>Sources: DfE Get Information About Schools & School Performance Data, Compiled by Lurnable. Lurnable Does Not Rank Schools.</p></section>
      </Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["Grammar Schools", BASE + "/grammar-schools"], ["All Schools", BASE + "/grammar-schools/search"]])) }} />
    </>
  );
}

/* ---------- Post-16 provider profile (kept out of Google, as decided 22 Dec 2026) ---------- */
export async function providerMetadata(urn: string): Promise<Metadata> {
  const d = await post16Provider(urn);
  if (!d) return { robots: { index: false, follow: true } };
  return { title: { absolute: d.provider.name + ": Post-16 Results & Destinations · Lurnable" }, description: "Past A level, T Level & applied results and where students went next at " + d.provider.name + ", from DfE data.", alternates: { canonical: BASE + "/post-16/provider/" + urn }, robots: { index: false, follow: true } };
}
export async function ProviderPage({ urn }: { urn: string }) {
  const d = await post16Provider(urn);
  if (!d) notFound();
  const p = d.provider;
  const rel = latest(d.releases);
  const destRel = (d.releases || []).find((r) => Object.keys(r.destinations || {}).length);
  const o = (k: string) => show(rel?.outcomes[k]);
  const de = (k: string) => show(destRel?.destinations[k]);
  const years = (d.releases || []).filter((r) => r.performancePublishable).slice(0, 6);
  return (
    <>
      <Frame crumbs={[["Post-16 Routes", "/post-16"], [p.name, ""]]} kicker={p.providerType + " · " + p.localAuthority} title={p.name} sub={d.identity.location || p.localAuthority}
        lead="Past Results by Course Type & Where Students Went Next, From DfE Data."
        glance={[["Ages", p.ageRange], ["Pupils", p.gender], ["Status", p.historicStatus], ["Latest Data", p.latestIdentityYear]]}
        ctas={[["Take the Post-GCSE Quiz", "/post-gcse"], ["All Post-16 Routes", "/post-16"]]} band={P16_BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
            {card("#eef0ff", "#4f46e5", "Students" + (rel ? " " + rel.academicYear : ""), rel ? <>{stat("Students Aged 16–18", o("TPUP1618"))}{stat("A Level Students", o("TALLPUP_ALEV_1618"))}{stat("Applied General Students", o("TALLPUP_AGEN"))}{stat("T Level Students", o("TALLPUP_TLEV"))}</> : <p style={{ margin: 0 }}>No Results Published.</p>)}
            {card("#effcd2", "#3d5a00", "Average Points" + (rel ? " " + rel.academicYear : ""), rel ? <>{stat("Per A Level Entry", o("TALLPPE_ALEV_1618"))}{stat("Per Applied General Entry", o("TALLPPE_AGEN"))}{stat("Per T Level", o("TALLPPE_TLEV"))}</> : <p style={{ margin: 0 }}>No Results Published.</p>)}
            {card("#fef6e1", "#8a5a00", "Where Students Went" + (destRel ? " (" + destRel.academicYear + ")" : ""), destRel ? <>{stat("University", de("TOT_HEPER"))}{stat("Apprenticeships", de("TOT_APPRENPER"))}{stat("Employment", de("TOT_EMPLOYMENTPER"))}{stat("Stayed in Education or Work", de("TOT_OVERALLPER"))}</> : <p style={{ margin: 0 }}>No Destination Data Published.</p>)}
          </div>
        </section>
        {years.length > 1 && <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Over Time</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Results by Year</h2>
          <div style={{ overflowX: "auto", marginTop: "14px" }}>
            <table style={{ borderCollapse: "collapse", minWidth: "520px", width: "100%", fontSize: "15px", color: H }}>
              <thead><tr style={{ background: "#eef0ff" }}>{["Year", "Students 16–18", "A Level Points", "Went to University"].map((h) => <th key={h} style={{ textAlign: "left", padding: "10px 12px" }}>{h}</th>)}</tr></thead>
              <tbody>{years.map((r) => <tr key={r.academicYear} style={{ borderBottom: "1px solid rgba(30,23,77,.1)" }}><td style={{ padding: "10px 12px", fontWeight: 700 }}>{r.academicYear}</td><td style={{ padding: "10px 12px" }}>{show(r.outcomes.TPUP1618) || "–"}</td><td style={{ padding: "10px 12px" }}>{show(r.outcomes.TALLPPE_ALEV_1618) || "–"}</td><td style={{ padding: "10px 12px" }}>{show(r.destinations.TOT_HEPER) || "–"}</td></tr>)}</tbody>
            </table>
          </div>
        </section>}
        <section className="wrap" style={{ paddingTop: "40px" }}>
          {card("#fde8e8", "#8a1c1c", "Check With the College Now", <ul style={{ margin: 0, paddingLeft: "18px" }}>{d.verifyNow.map((v) => <li key={v}>{v}</li>)}</ul>)}
        </section>
        <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Sources: " + Object.values(d.meta.source || {}).map((x) => x.name).join(" & ") + ", Compiled by Lurnable. Past Figures Give Context; They Don't Predict Your Results."}</p></section>
      </Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["Post-16 Routes", BASE + "/post-16"], [p.name, BASE + "/post-16/provider/" + urn]])) }} />
    </>
  );
}
