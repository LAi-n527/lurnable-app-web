// CUET tools (29 Dec 2026): course finder (/cuet/check-eligibility), paper planner (/cuet/paper-planner) and
// university compare (/cuet/compare). Plain forms that run on the server: no sign-in, nothing stored.
// Data: the old app's public CUET API through src/lib/cuetData.ts (read-only, cached daily).
import type { Metadata } from "next";
import { cuetProgrammes, cuetInstitutions, cuetUniversity, cuetSlug, type CuetProg } from "@/lib/cuetData";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { uniName, progName, BAND, when } from "@/views/CuetPages";

const BASE = "https://lurnable.app";
type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v || "").trim().slice(0, 200);
const many = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => x.trim()).filter(Boolean);
const list = (s: string) => s.split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean).slice(0, 12);
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
// A paper "matches" one of yours if any part of its name ("Mathematics / Applied Mathematics") shares the word you typed.
const hit = (paper: string, mine: string[]) => mine.some((m) => paper.split("/").some((part) => { const a = norm(part), b = norm(m); return !!b && (a.includes(b) || b.includes(a)); }));
const field: React.CSSProperties = { width: "100%", border: "1px solid #d9d6ee", borderRadius: "12px", padding: "12px 14px", font: "16px Figtree,sans-serif", color: H, background: "#fff", boxSizing: "border-box" };
const label = (t: string, el: React.ReactNode, wide = false) => <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontWeight: 700, color: H, fontSize: "15px", gridColumn: wide ? "1 / -1" : undefined }}>{t}{el}</label>;
const button = (t: string) => <button type="submit" style={{ background: H, color: "#fff", border: 0, borderRadius: "12px", padding: "15px 24px", font: "800 16px Figtree,sans-serif", cursor: "pointer", justifySelf: "start" }}>{t}</button>;
const formBox = (children: React.ReactNode) => <section className="wrap" style={{ paddingTop: "40px" }}><form method="get" style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "14px", alignItems: "end" }}>{children}</form></section>;
const SRC = <section className="wrap" style={{ paddingTop: "18px" }}><p style={{ fontSize: "13px", margin: 0 }}>Source: NTA CUET (UG) 2026-27 Participating Universities Lists, Compiled by Lurnable. A Guide, Not a Decision: Always Confirm With Each University&apos;s Current Notice.</p></section>;
const ldx = (items: [string, string][]) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["CUET", BASE + "/cuet"], ...items])) }} />;
const head = (k: string, t: string, sub?: string) => <><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>{k}</div><h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{t}</h2>{sub && <p style={{ margin: "6px 0 0" }}>{sub}</p>}</>;
async function families() {
  const d = await cuetProgrammes({});
  return (d?.families || []).slice().sort();
}
const meta = (title: string, description: string, path: string): Metadata => ({ title: { absolute: title }, description, alternates: { canonical: BASE + path } });

/* ---------- Course finder ---------- */
export const finderMetadata = meta("CUET Course Finder 2026-27: Courses That Fit Your Subjects & Papers · Lurnable", "Search every CUET (UG) course by subject or area, then see which ones list your papers and where your Class XII marks meet the stated minimum.", "/cuet/check-eligibility");
const STATUS = {
  ok: { t: "Worth a Look: Check the Wording", bg: "#effcd2", c: "#3d5a00" },
  papers: { t: "None of Your Papers Listed", bg: "#fef6e1", c: "#8a5a00" },
  marks: { t: "Below the Stated Minimum Marks", bg: "#fde8e8", c: "#8a1c1c" },
};
export async function FinderPage({ sp }: { sp: SP }) {
  const q = one(sp.q), fam = one(sp.family), subj = list(one(sp.subjects)), mine = list(one(sp.papers));
  const mk = Number(one(sp.marks)) || 0;
  const fams = await families();
  const ran = !!(q || fam);
  const d = ran ? await cuetProgrammes({ search: q || undefined, family: fams.includes(fam) ? fam : undefined, pages: 3 }) : null;
  const rows = (d?.programmes || []).map((p) => {
    const listed = p.cuetPapers || [];
    const overlap = listed.filter((x) => hit(x, mine));
    const min = p.minimumMarks && p.minimumMarks >= 30 ? p.minimumMarks : 0;
    const s: keyof typeof STATUS = mk && min && mk < min ? "marks" : mine.length && listed.length && !overlap.length ? "papers" : "ok";
    return { p, overlap, min, s };
  }).sort((a, b) => ["ok", "papers", "marks"].indexOf(a.s) - ["ok", "papers", "marks"].indexOf(b.s) || b.overlap.length - a.overlap.length);
  const shown = rows.slice(0, 60);
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], ["Course Finder", ""]]} kicker="CUET (UG) 2026-27 · Free Tool" title="CUET Course Finder" sub="Courses That Fit Your Subjects & Papers"
        lead="Search Any Course or Area, Then See Which Ones List Your Papers & Where Your Marks Meet the Stated Minimum."
        glance={[["Free", "No Sign-Up"], ["Universities", "242"], ["Courses", "6,600+"]]}
        ctas={[["Plan My Papers", "/cuet/paper-planner"], ["Compare Universities", "/cuet/compare"]]} band={BAND}>
        {formBox(<>
          {label("Course or Subject", <input name="q" defaultValue={q} placeholder="e.g. Economics, B.Com, Psychology" style={field} />)}
          {label("Course Area", <select name="family" defaultValue={fam} style={field}><option value="">All Areas</option>{fams.map((f) => <option key={f}>{f}</option>)}</select>)}
          {label("Your CUET Papers", <input name="papers" defaultValue={mine.join(", ")} placeholder="e.g. English, Mathematics, Economics" style={field} />)}
          {label("Your Class XII Subjects", <input name="subjects" defaultValue={subj.join(", ")} placeholder="e.g. Mathematics, Economics, English" style={field} />)}
          {label("Class XII Marks % (Optional)", <input name="marks" type="number" min={0} max={100} defaultValue={mk || ""} placeholder="e.g. 75" style={field} />)}
          {button("Find My Courses")}
        </>)}
        {!ran && <section className="wrap" style={{ paddingTop: "30px" }}><p style={{ margin: 0 }}>Type a Course or Pick an Area to Start. Add Your Papers & Marks for a Closer Match.</p></section>}
        {ran && <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Results", d ? d.total.toLocaleString("en-GB") + " Courses Found" : "Search Unavailable Right Now", d && d.total > shown.length ? "Showing the " + shown.length + " Closest. Narrow Your Search to See More." : undefined)}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "12px", marginTop: "16px" }}>
            {shown.map(({ p, overlap, min, s }) => {
              const st = STATUS[s];
              const xii = (p.classXiiRequirements || []).map((x) => (subj.length && hit(x, subj) ? x + " (Yours)" : x));
              return (
                <a key={p.id} href={"/cuet/" + p.institution.slug + "/" + p.slug} style={{ background: "#fff", border: "1px solid #e6e3f5", borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ alignSelf: "flex-start", background: st.bg, color: st.c, borderRadius: "99px", padding: "4px 10px", fontSize: "12px", fontWeight: 800 }}>{st.t}</span>
                  <span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{progName(p.name)}</span>
                  <span style={{ fontSize: "14px", color: H }}>{uniName(p.institution.name)}</span>
                  <span style={{ fontSize: "13px" }}>{"CUET: " + (p.cuetPapers.length ? p.cuetPapers.join(", ") : "Not Stated") + (mine.length && p.cuetPapers.length ? " (" + overlap.length + " of Yours)" : "")}</span>
                  {xii.length > 0 && <span style={{ fontSize: "13px" }}>{"Class XII: " + xii.join(", ")}</span>}
                  <span style={{ fontSize: "13px" }}>{"Minimum: " + (min ? min + "% in Class XII" : "See the Official Wording")}</span>
                </a>
              );
            })}
          </div>
          {d && !shown.length && <p style={{ marginTop: "14px" }}>No Courses Match. Try a Shorter Word or Another Area.</p>}
          <p style={{ fontSize: "13px", marginTop: "14px" }}>Labels Compare Your Answers With the Listed Papers & Stated Minimum Only. Many Courses Need Just Some of the Listed Papers, & Category Relaxations Apply. Open a Course for the Official Wording.</p>
        </section>}
        {SRC}
      </Frame>
      {ldx([["Course Finder", BASE + "/cuet/check-eligibility"]])}
    </>
  );
}

/* ---------- Paper planner ---------- */
export const plannerMetadata = meta("CUET Paper Planner 2026-27: Which Papers Keep Most Courses Open · Lurnable", "Pick the course areas you might study and see which CUET (UG) papers those courses ask for most often.", "/cuet/paper-planner");
export async function PlannerPage({ sp }: { sp: SP }) {
  const fams = await families();
  const chosen = many(sp.area).filter((f) => fams.includes(f)).slice(0, 3);
  const subj = list(one(sp.subjects));
  const data = await Promise.all(chosen.map((f) => cuetProgrammes({ family: f, pages: 15 })));
  const progs = data.flatMap((d) => d?.programmes || []);
  const counts = new Map<string, number>();
  for (const p of progs) for (const x of new Set(p.cuetPapers || [])) counts.set(x, (counts.get(x) || 0) + 1);
  const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 18);
  const none = progs.filter((p) => !(p.cuetPapers || []).length).length;
  const unis = new Set(progs.map((p) => p.institution.slug)).size;
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], ["Paper Planner", ""]]} kicker="CUET (UG) 2026-27 · Free Tool" title="CUET Paper Planner" sub="Which Papers Keep Most Courses Open"
        lead="Pick Up to Three Course Areas & See Which CUET Papers Those Courses Ask For Most Often."
        glance={[["Free", "No Sign-Up"], ["Course Areas", String(fams.length || 21)], ["Pick", "Up to 3"]]}
        ctas={[["Find My Courses", "/cuet/check-eligibility"], ["All Course Areas", "/cuet/families"]]} band={BAND}>
        {formBox(<>
          <fieldset style={{ gridColumn: "1 / -1", border: 0, padding: 0, margin: 0 }}>
            <legend style={{ fontWeight: 700, color: H, fontSize: "15px", marginBottom: "8px" }}>Course Areas You Might Study</legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>{fams.map((f) => <label key={f} style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#fff", borderRadius: "99px", padding: "8px 14px", fontWeight: 700, fontSize: "14px", color: H, cursor: "pointer" }}><input type="checkbox" name="area" value={f} defaultChecked={chosen.includes(f)} />{f}</label>)}</div>
          </fieldset>
          {label("Your Class XII Subjects (Optional)", <input name="subjects" defaultValue={subj.join(", ")} placeholder="e.g. Mathematics, Economics, English" style={field} />)}
          {button("Plan My Papers")}
        </>)}
        {!chosen.length && <section className="wrap" style={{ paddingTop: "30px" }}><p style={{ margin: 0 }}>Tick One to Three Areas to Start.</p></section>}
        {chosen.length > 0 && <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Your Plan", "Papers Asked For Most Often", progs.length.toLocaleString("en-GB") + " Courses at " + unis + (unis === 1 ? " University" : " Universities") + " in " + chosen.join(", ") + ".")}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "18px" }}>
            {ranked.map(([paper, n], k) => {
              const pct = Math.round((n / Math.max(1, progs.length)) * 100);
              const yours = subj.length > 0 && hit(paper, subj);
              return (
                <a key={paper} href={"/cuet/subjects/" + cuetSlug(paper)} style={{ display: "grid", gridTemplateColumns: "minmax(150px,1.2fr) 3fr auto", alignItems: "center", gap: "12px", background: TINT[k % TINT.length], borderRadius: "14px", padding: "12px 16px", color: H }}>
                  <span style={{ fontWeight: 800 }}>{paper}{yours && <span style={{ display: "block", fontSize: "12px", color: "#3d5a00" }}>Matches a Subject You Take</span>}</span>
                  <span style={{ background: "rgba(30,23,77,.1)", borderRadius: "99px", height: "10px", overflow: "hidden" }}><span style={{ display: "block", width: pct + "%", height: "100%", background: H, borderRadius: "99px" }} /></span>
                  <span style={{ fontWeight: 800, fontSize: "14px", whiteSpace: "nowrap" }}>{pct + "% · " + n.toLocaleString("en-GB")}</span>
                </a>
              );
            })}
          </div>
          <p style={{ fontSize: "13px", marginTop: "14px" }}>{"Shows How Often Each Paper Is Listed, Not That You Need All of Them: Most Courses Ask for Some of Their Listed Papers." + (none ? " " + none + " Courses Here List No Papers." : "")}</p>
        </section>}
        {SRC}
      </Frame>
      {ldx([["Paper Planner", BASE + "/cuet/paper-planner"]])}
    </>
  );
}

/* ---------- University compare ---------- */
export const compareMetadata = meta("Compare CUET Universities 2026-27 Side by Side · Lurnable", "Compare up to three CUET (UG) universities: type, number of courses, course areas, the papers they ask for most and stated minimum marks.", "/cuet/compare");
const top = (ps: CuetProg[], k: (p: CuetProg) => string[], n: number) => {
  const m = new Map<string, number>();
  for (const p of ps) for (const x of new Set(k(p))) m.set(x, (m.get(x) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([x]) => x);
};
export async function ComparePage({ sp }: { sp: SP }) {
  const all = (await cuetInstitutions())?.institutions.slice().sort((a, b) => uniName(a.name).localeCompare(uniName(b.name))) || [];
  const picked = [one(sp.a), one(sp.b), one(sp.c)].filter((s) => /^[a-z0-9-]{2,160}$/.test(s));
  const got = (await Promise.all(picked.map((s) => cuetUniversity(s)))).filter((x): x is NonNullable<typeof x> => !!x);
  const pick = (n: string, v: string) => <select name={n} defaultValue={v} style={field}><option value="">Choose a University</option>{all.map((i) => <option key={i.slug} value={i.slug}>{uniName(i.name)}</option>)}</select>;
  const rows: [string, (d: (typeof got)[number]) => React.ReactNode][] = [
    ["Type", (d) => d.institution.type],
    ["Courses Through CUET", (d) => d.programmes.length],
    ["Course Areas", (d) => top(d.programmes, (p) => [p.courseFamily], 6).join(", ") || "Not Stated"],
    ["Papers Asked For Most", (d) => top(d.programmes, (p) => p.cuetPapers || [], 4).join(", ") || "Not Stated"],
    ["Lowest Stated Minimum", (d) => { const m = d.programmes.map((p) => p.minimumMarks || 0).filter((x) => x >= 30); return m.length ? Math.min(...m) + "% in Class XII" : "See Each Course"; }],
    ["Last Verified", (d) => when(d.institution.lastVerified)],
    ["Every Course", (d) => <a href={"/cuet/university/" + d.institution.slug} style={{ fontWeight: 800, color: "#4f46e5" }}>See All Courses →</a>],
  ];
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], ["Compare Universities", ""]]} kicker="CUET (UG) 2026-27 · Free Tool" title="Compare CUET Universities" sub="Up to Three, Side by Side"
        lead="Type, Number of Courses, Course Areas & the Papers Each University Asks For Most."
        glance={[["Free", "No Sign-Up"], ["Universities", String(all.length || 242)], ["Compare", "Up to 3"]]}
        ctas={[["Find My Courses", "/cuet/check-eligibility"], ["All Universities", "/cuet/universities"]]} band={BAND}>
        {formBox(<>{label("First University", pick("a", picked[0] || ""))}{label("Second University", pick("b", picked[1] || ""))}{label("Third University (Optional)", pick("c", picked[2] || ""))}{button("Compare")}</>)}
        {got.length < 2 && <section className="wrap" style={{ paddingTop: "30px" }}><p style={{ margin: 0 }}>Choose at Least Two Universities to Compare.</p></section>}
        {got.length >= 2 && <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Side by Side", got.map((d) => uniName(d.institution.name)).join(" vs "))}
          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: got.length * 220 + 160 + "px", fontSize: "15px", color: H }}>
              <thead><tr><th style={{ width: "160px" }} />{got.map((d, k) => <th key={d.institution.slug} style={{ textAlign: "left", padding: "12px", background: TINT[k % TINT.length], borderRadius: "12px 12px 0 0", font: "800 17px 'Bricolage Grotesque',sans-serif" }}>{uniName(d.institution.name)}</th>)}</tr></thead>
              <tbody>{rows.map(([t, f]) => <tr key={t} style={{ borderBottom: "1px solid rgba(30,23,77,.1)" }}><td style={{ padding: "12px", fontWeight: 800, verticalAlign: "top" }}>{t}</td>{got.map((d) => <td key={d.institution.slug} style={{ padding: "12px", verticalAlign: "top" }}>{f(d)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>}
        {SRC}
      </Frame>
      {ldx([["Compare Universities", BASE + "/cuet/compare"]])}
    </>
  );
}
