// University head-to-head pages (/compare/<a>-vs-<b>), drawn at /compare-pages/<slug> (see src/proxy.ts).
// Data: src/lib/uniCompare.ts (facts & table positions) and src/lib/uniOutcomes.ts (LIRA profile & official outcome figures).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAIRS, UNIS, UNI_CHECKED, type Uni } from "@/lib/uniCompare";
import { OUTCOMES, type Fig } from "@/lib/uniOutcomes";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";

const BASE = "https://lurnable.app";
const BAND = { t: "Choosing Between Universities?", d: "UEP Helps Students Compare Courses, Shortlist & Apply With an Advisor.", prog: "uep" };
const TABLE = { CUG: "Complete University Guide 2027 (UK)", QS: "QS World University Rankings 2027" };
const rankText = (u: Uni) => (u.rank ? (u.table === "CUG" ? u.rank + " in the UK" : u.rank + " in the World") : "Not in This Table");
const TEF: Record<number, string> = { 3: "Gold", 2: "Silver", 1: "Bronze" };
const pct = (f?: Fig) => (f ? f.v.toFixed(1).replace(/\.0$/, "") + "%" : "Not Published");
const money = (f: Fig | undefined, sym: string) => (f ? sym + Math.round(f.v).toLocaleString("en-GB") : "Not Published");
const tef = (f?: Fig) => (f ? TEF[f.v] ?? "Not Published" : "Not Rated");
const conf = (c: number) => (c >= 0.9 ? "High Confidence" : c >= 0.7 ? "Good Confidence" : "Limited Data");
const key = (u: Uni) => Object.keys(UNIS).find((k) => UNIS[k] === u) ?? "";
const oc = (u: Uni) => OUTCOMES[key(u)];
const lira = (u: Uni) => { const o = oc(u); return o && o.lira.score != null ? <span><strong>{o.lira.score} / 100</strong>{" · " + conf(o.lira.confidence)}</span> : "Not Yet Scored"; };
const num = (r: string) => Number(r.replace(/[^0-9]/g, "")) || 0;
const out = (h: string, t: string) => <a href={h} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 800, color: "#4f46e5" }}>{t + " →"}</a>;

export function compareMeta(slug: string): Metadata {
  const p = PAIRS.find((x) => x.slug === slug);
  if (!p) return {};
  const a = UNIS[p.a], b = UNIS[p.b];
  return { title: { absolute: a.n + " vs " + b.n + ": Side by Side · Lurnable" }, description: a.n + " or " + b.n + "? Location, group & where each sits in the " + TABLE[a.table].replace(/ \(UK\)/, "") + ", with what to check next.", alternates: { canonical: BASE + "/compare/" + slug } };
}

export function ComparePairPage({ slug }: { slug: string }) {
  const p = PAIRS.find((x) => x.slug === slug);
  if (!p) notFound();
  const a = UNIS[p.a], b = UNIS[p.b];
  const uk = a.table === "CUG";
  const ra = num(a.rank), rb = num(b.rank);
  const higher = ra && rb && ra !== rb ? (ra < rb ? a : b) : null;
  const lead = higher ? higher.n + " Sits Higher in the " + TABLE[a.table].replace(/ \(UK\)/, "") + ", but Course Fit Matters More Than the Overall Table." : "An Overall Table Can't Pick for You: Course Fit Matters Most.";
  const rows: [string, (u: Uni) => React.ReactNode][] = [
    ["Location", (u) => u.city + ", " + u.land],
    ["Group", (u) => u.group],
    [uk ? "Complete University Guide 2027" : "QS World Rankings 2027", (u) => <strong>{rankText(u)}</strong>],
    ["Official Site", (u) => out(u.site, "Visit Site")],
  ];
  const us = a.land === "United States";
  const outRows: [string, (u: Uni) => React.ReactNode][] = !oc(a) || !oc(b) ? [] : uk ? [
    ["Lurnable LIRA Profile", lira],
    ["Students Who Continue Into Year 2", (u) => pct(oc(u)?.continuation_rate)],
    ["Graduates in Work or Study", (u) => pct(oc(u)?.employment_rate)],
    ["Graduates in Highly Skilled Work", (u) => pct(oc(u)?.graduate_job_rate)],
    ["Median Salary 15 Months On", (u) => money(oc(u)?.median_salary, "£")],
    ["Median Earnings 5 Years On", (u) => money(oc(u)?.leo5_median_earnings, "£")],
    ["Students Satisfied Overall (NSS)", (u) => pct(oc(u)?.nss_overall)],
    ["TEF 2023 Rating", (u) => tef(oc(u)?.tef_overall)],
  ] : us ? [
    ["Lurnable LIRA Profile", lira],
    ["Admission Rate", (u) => pct(oc(u)?.admission_rate)],
    ["First-Year Students Who Return", (u) => pct(oc(u)?.retention_rate)],
    ["Students Who Graduate", (u) => pct(oc(u)?.completion_rate)],
    ["Median Earnings 10 Years On", (u) => money(oc(u)?.median_earnings_10yr, "$")],
    ["Average Net Price per Year", (u) => money(oc(u)?.net_price, "$")],
  ] : [];
  const more = PAIRS.filter((x) => x.g === p.g && x.slug !== slug).slice(0, 6);
  const checks = uk
    ? [["Course-Level Results", "Satisfaction, Continuation & Graduate Jobs for Your Exact Course on Discover Uni.", "https://discoveruni.gov.uk"], ["Entry Requirements", "Grades & Subjects Differ by Course: Check Each Course Page.", ""], ["Your UCAS Points", "See Where Your Predicted Grades Land.", "/ucas-points-calculator"]]
    : [["Admissions & Testing", "Each University Sets Its Own Rules on Tests, Essays & Deadlines.", ""], ["Full Cost", "Check Each University's Cost of Attendance & Aid for International Students.", ""], ["Where to Study", "Compare Countries for Cost, Work Rights & Visas.", "/where-to-study"]];
  return (
    <>
      <Frame crumbs={[["Compare Universities", "/compare"], [a.n.replace(/ \(.*\)$/, "") + " vs " + b.n.replace(/ \(.*\)$/, ""), ""]]} kicker={"Head to Head · " + p.t} title={a.n.replace(/ \(.*\)$/, "") + " vs " + b.n.replace(/ \(.*\)$/, "")} sub="Side by Side"
        lead={lead}
        glance={[[a.n.replace(/ \(.*\)$/, ""), rankText(a)], [b.n.replace(/ \(.*\)$/, ""), rankText(b)], ["Table", uk ? "CUG 2027" : "QS 2027"]]}
        ctas={[["All Match-Ups", "/compare"], uk ? ["UK University Rankings", "/uk-universities"] : ["Where to Study", "/where-to-study"]]} band={BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Side by Side</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>The Facts</h2>
          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", fontSize: "15px", color: H }}>
              <thead><tr><th style={{ width: "30%" }} />{[a, b].map((u, k) => <th key={u.n} style={{ textAlign: "left", padding: "12px", background: TINT[k], borderRadius: "12px 12px 0 0", font: "800 17px 'Bricolage Grotesque',sans-serif" }}>{u.n}</th>)}</tr></thead>
              <tbody>{rows.map(([t, f]) => <tr key={t} style={{ borderBottom: "1px solid rgba(30,23,77,.1)" }}><td style={{ padding: "12px", fontWeight: 800, verticalAlign: "top" }}>{t}</td>{[a, b].map((u) => <td key={u.n} style={{ padding: "12px", verticalAlign: "top" }}>{f(u)}</td>)}</tr>)}</tbody>
            </table>
          </div>
          {(!a.rank || !b.rank) && <p style={{ fontSize: "13px", marginTop: "10px" }}>{(!a.rank ? a.n : b.n) + " Isn't Included in the " + TABLE[a.table] + " Main Table, So There's No Position to Compare."}</p>}
        </section>
        {outRows.length > 0 && <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Outcomes</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>What Happens to Students</h2>
          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", fontSize: "15px", color: H }}>
              <thead><tr><th style={{ width: "30%" }} />{[a, b].map((u, k) => <th key={u.n} style={{ textAlign: "left", padding: "12px", background: TINT[k], borderRadius: "12px 12px 0 0", font: "800 17px 'Bricolage Grotesque',sans-serif" }}>{u.n}</th>)}</tr></thead>
              <tbody>{outRows.map(([t, f]) => <tr key={t} style={{ borderBottom: "1px solid rgba(30,23,77,.1)" }}><td style={{ padding: "12px", fontWeight: 800, verticalAlign: "top" }}>{t}</td>{[a, b].map((u) => <td key={u.n} style={{ padding: "12px", verticalAlign: "top" }}>{f(u)}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p style={{ fontSize: "13px", marginTop: "10px" }}>{uk
            ? "Whole-University Figures From the Discover Uni Dataset (OfS/HESA, CC BY 4.0): Continuation (OfS), Graduate Outcomes (HESA, 15 Months After Graduating), Earnings (DfE LEO, 5 Years On), National Student Survey (OfS) & TEF 2023 (OfS). Your Course Can Differ: Check It on Discover Uni."
            : "Whole-University Figures From the U.S. Department of Education College Scorecard. Net Price Is the Average for Aided US Students; International Students Usually Pay More."}{" The LIRA Profile Is Lurnable's Own Reading of These Figures, Out of 100 With Its Confidence. It Is Not a Ranking."}</p>
        </section>}
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Before You Choose</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>What the Table Can&apos;t Tell You</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "12px", marginTop: "16px" }}>
            {checks.map(([t, d, h], k) => <div key={t} style={{ background: TINT[(k + 2) % TINT.length], borderRadius: "16px", padding: "16px 18px", color: H }}><div style={{ font: "800 18px 'Bricolage Grotesque',sans-serif" }}>{t}</div><div style={{ marginTop: "4px", fontSize: "15px" }}>{d}</div>{h && <div style={{ marginTop: "8px", fontSize: "14px" }}>{h.startsWith("http") ? out(h, "Open") : <a href={h} style={{ fontWeight: 800, color: "#4f46e5" }}>Open →</a>}</div>}</div>)}
          </div>
        </section>
        {more.length > 0 && <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>{"More Match-Ups · " + p.g}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "10px", marginTop: "12px" }}>
            {more.map((x, k) => <a key={x.slug} href={"/compare/" + x.slug} style={{ background: TINT[k % TINT.length], borderRadius: "14px", padding: "14px 16px", color: H }}><div style={{ fontWeight: 800 }}>{UNIS[x.a].n.replace(/ \(.*\)$/, "") + " vs " + UNIS[x.b].n.replace(/ \(.*\)$/, "")}</div><div style={{ fontSize: "13px" }}>{x.t}</div></a>)}
          </div>
        </section>}
        <section className="wrap" style={{ paddingTop: "18px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Source: " + TABLE[a.table] + (uk ? ", Full Table" : ", Published 18 June 2026") + ". Checked " + UNI_CHECKED + ". Group Membership From the Russell Group, Ivy League & Group of Eight. Lurnable Does Not Rank Universities."}</p></section>
      </Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["Compare Universities", BASE + "/compare"], [a.n + " vs " + b.n, BASE + "/compare/" + slug]])) }} />
    </>
  );
}
