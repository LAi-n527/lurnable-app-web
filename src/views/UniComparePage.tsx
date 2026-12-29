// University head-to-head pages (/compare/<a>-vs-<b>), drawn at /compare-pages/<slug> (see src/proxy.ts).
// Data: src/lib/uniCompare.ts. Published facts only; Lurnable's outcome figures wait for the approved dataset.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAIRS, UNIS, UNI_CHECKED, type Uni } from "@/lib/uniCompare";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";

const BASE = "https://lurnable.app";
const BAND = { t: "Choosing Between Universities?", d: "UEP Helps Students Compare Courses, Shortlist & Apply With an Advisor.", prog: "uep" };
const TABLE = { CUG: "Complete University Guide 2027 (UK)", QS: "QS World University Rankings 2027" };
const rankText = (u: Uni) => (u.rank ? (u.table === "CUG" ? u.rank + " in the UK" : u.rank + " in the World") : "Not in This Table");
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
