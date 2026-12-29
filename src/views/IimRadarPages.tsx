// IIM Admissions Radar (/iim-observatory/admissions-radar) and IIM Undergraduate Admissions 2027 guide
// (/iim-observatory/undergraduate-admissions-2027), 29 Dec 2026. Data: src/lib/iim.ts & src/lib/iimRadar.ts.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { IIM_PROGS, type IimProg } from "@/lib/iim";
import { RADAR, FAMS, KEY_DATES, RADAR_CHECKED, type RadarRow } from "@/lib/iimRadar";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

const BASE = "https://lurnable.app";
const BAND = { t: "Planning for an IIM?", d: "UEP Helps Students Plan Tests, Applications & Interviews With an Advisor.", prog: "uep" };
const rows = IIM_PROGS.filter((p) => RADAR[p.slug]).map((p) => ({ p, r: RADAR[p.slug] }));
const STATE: Record<RadarRow["state"], { t: string; bg: string; c: string }> = {
  confirmed: { t: "2027 Dates Confirmed", bg: "#effcd2", c: "#3d5a00" },
  test: { t: "2027 Test Date Confirmed", bg: "#eef0ff", c: "#4f46e5" },
  awaited: { t: "2027 Dates Not Yet Announced", bg: "#fef6e1", c: "#8a5a00" },
};
const head = (k: string, t: string, sub?: string) => <><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>{k}</div><h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{t}</h2>{sub && <p style={{ margin: "6px 0 0" }}>{sub}</p>}</>;
const out = (h: string, t: string) => <a href={h} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 800, color: "#4f46e5" }}>{t + " →"}</a>;
const line = (k: string, v: string, strong = false) => <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "6px 0", borderBottom: "1px solid rgba(30,23,77,.08)", fontSize: "14px" }}><span>{k}</span>{strong ? <strong style={{ textAlign: "right" }}>{v}</strong> : <span style={{ textAlign: "right" }}>{v}</span>}</div>;
const warn = <section className="wrap" style={{ paddingTop: "30px" }}><div style={{ background: "#fde8e8", borderRadius: "16px", padding: "16px 20px", color: H }}><strong>A Test Score Doesn&apos;t Apply for You.</strong> Most IIMs Need Their Own Application As Well As the Test: Check Both Steps for Every Programme.</div></section>;
const src = <section className="wrap" style={{ paddingTop: "18px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"2027 Dates: IIM Indore IPM Admissions Page (Announcement of 9 November 2026) & IIM Bangalore UG Admissions FAQ, Checked " + RADAR_CHECKED + ". Last Year's Dates Are Timing Only, Not 2027 Dates. Always Confirm With Each IIM."}</p></section>;
const crumb = (t: string, path: string) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["IIM Observatory", BASE + "/iim-observatory"], [t, BASE + path]])) }} />;

function Card({ p, r, k }: { p: IimProg; r: RadarRow; k: number }) {
  const s = STATE[r.state];
  return (
    <div style={{ background: TINT[k % TINT.length], borderRadius: "18px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "6px" }}>
      <span style={{ alignSelf: "flex-start", background: s.bg, color: s.c, borderRadius: "99px", padding: "4px 10px", fontSize: "12px", fontWeight: 800 }}>{s.t}</span>
      <a href={"/iim-observatory/" + p.slug} style={{ font: "800 18px 'Bricolage Grotesque',sans-serif", color: H }}>{p.prog}</a>
      <span style={{ fontSize: "14px", color: H }}>{p.inst + " · " + tc(p.years) + " · " + r.mode + " · Interview: " + r.interview}</span>
      {r.now.length > 0 && <div style={{ background: "#fff", borderRadius: "12px", padding: "8px 12px", marginTop: "4px" }}><div style={{ fontSize: "12px", fontWeight: 800, color: "#3d5a00" }}>2027 Entry</div>{r.now.map(([a, b]) => line(a, b, true))}</div>}
      {r.last.length > 0 && <details style={{ marginTop: "4px" }}><summary style={{ cursor: "pointer", fontSize: "14px", fontWeight: 700, color: H }}>{"Last Year's Timing (2026 Entry)"}</summary><div style={{ background: "#fff", borderRadius: "12px", padding: "8px 12px", marginTop: "6px" }}>{r.last.map(([a, b]) => line(a, b))}</div></details>}
      <a href={"/iim-observatory/" + p.slug} style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5", marginTop: "2px" }}>Full Programme Profile →</a>
    </div>
  );
}

/* ---------- Admissions Radar ---------- */
export const radarMetadata: Metadata = withSeo({ title: { absolute: "IIM Undergraduate Admissions Radar 2027: Every Date in One Place · Lurnable" }, description: "Which IIM undergraduate programmes have confirmed 2027 dates, what comes next, and last year's timing for the rest. Checked " + RADAR_CHECKED + ".", alternates: { canonical: BASE + "/iim-observatory/admissions-radar" } });
export function RadarPage() {
  const n = (s: RadarRow["state"]) => rows.filter((x) => x.r.state === s).length;
  return (
    <>
      <Frame crumbs={[["IIM Observatory", "/iim-observatory"], ["Admissions Radar", ""]]} kicker={"IIM Undergraduate · Checked " + RADAR_CHECKED} title="IIM Admissions Radar" sub="Every 2027 Date in One Place"
        lead="What Has Been Announced for 2027 Entry, What Comes Next & Last Year's Timing for the Rest."
        glance={[["Programmes", String(rows.length)], ["2027 Dates Confirmed", String(n("confirmed"))], ["2027 Test Date Confirmed", String(n("test"))], ["Not Yet Announced", String(n("awaited"))]]}
        ctas={[["2027 Guide", "/iim-observatory/undergraduate-admissions-2027"], ["Which IIMs Could I Reach?", "/iim-predictor"]]} band={BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Coming Up", "Confirmed 2027 Dates")}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "12px", marginTop: "16px" }}>
            {KEY_DATES.map(([d, t, h], k) => <div key={t} style={{ background: TINT[k % TINT.length], borderRadius: "16px", padding: "16px 18px", color: H }}><div style={{ font: "800 20px 'Bricolage Grotesque',sans-serif" }}>{d}</div><div style={{ marginTop: "4px" }}>{t}</div><div style={{ marginTop: "8px", fontSize: "14px" }}>{out(h, "Official Page")}</div></div>)}
          </div>
        </section>
        {warn}
        {FAMS.map((f) => {
          const list = rows.filter((x) => x.r.fam === f.f);
          if (!list.length) return null;
          return (
            <section key={f.f} className="wrap" style={{ paddingTop: "40px" }}>
              {head("By Entrance Route", f.t, f.d)}
              {f.site && <p style={{ margin: "6px 0 0", fontSize: "14px" }}>{out(f.site, "Official Site")}</p>}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "12px", marginTop: "16px" }}>{list.map(({ p, r }, k) => <Card key={p.slug} p={p} r={r} k={k} />)}</div>
            </section>
          );
        })}
        {src}
      </Frame>
      {crumb("Admissions Radar", "/iim-observatory/admissions-radar")}
    </>
  );
}

/* ---------- 2027 Guide ---------- */
export const guideMetadata: Metadata = withSeo({ title: { absolute: "IIM Undergraduate Admissions 2027: Programmes, Tests & Dates · Lurnable" }, description: "Every IIM undergraduate programme for 2027 entry: the entrance route, length, mode, interview, and the 2027 dates confirmed so far.", alternates: { canonical: BASE + "/iim-observatory/undergraduate-admissions-2027" } });
export function GuidePage() {
  const iims = new Set(rows.map((x) => x.p.inst)).size;
  const th: React.CSSProperties = { textAlign: "left", padding: "10px 12px", whiteSpace: "nowrap" };
  const td: React.CSSProperties = { padding: "10px 12px", verticalAlign: "top" };
  return (
    <>
      <Frame crumbs={[["IIM Observatory", "/iim-observatory"], ["2027 Guide", ""]]} kicker={"IIM Undergraduate · Checked " + RADAR_CHECKED} title="IIM Undergraduate Admissions 2027" sub="Programmes, Tests & Dates"
        lead="Every IIM Degree You Can Join After Class XII, the Test Each One Uses & What Is Confirmed for 2027."
        glance={[["IIMs With UG Entry", String(iims)], ["Programmes", String(rows.length)], ["Entrance Routes", String(FAMS.length)], ["Last Checked", RADAR_CHECKED]]}
        ctas={[["Admissions Radar", "/iim-observatory/admissions-radar"], ["All IIM Programmes", "/iim-observatory"]]} band={BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Confirmed So Far", "Key 2027 Dates")}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "12px", marginTop: "16px" }}>
            {KEY_DATES.map(([d, t, h], k) => <div key={t} style={{ background: TINT[k % TINT.length], borderRadius: "16px", padding: "16px 18px", color: H }}><div style={{ font: "800 20px 'Bricolage Grotesque',sans-serif" }}>{d}</div><div style={{ marginTop: "4px" }}>{t}</div><div style={{ marginTop: "8px", fontSize: "14px" }}>{out(h, "Official Page")}</div></div>)}
          </div>
          <p style={{ margin: "12px 0 0" }}>Every Other Programme Has Not Announced 2027 Dates Yet. The Radar Shows Last Year&apos;s Timing as a Guide.</p>
        </section>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Entrance Routes", "Six Ways In")}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "12px", marginTop: "16px" }}>
            {FAMS.map((f, k) => { const n = rows.filter((x) => x.r.fam === f.f).length; return <div key={f.f} style={{ background: TINT[k % TINT.length], borderRadius: "16px", padding: "16px 18px", color: H }}><div style={{ font: "800 18px 'Bricolage Grotesque',sans-serif" }}>{f.t}</div><div style={{ fontSize: "14px", fontWeight: 700, marginTop: "2px" }}>{n + (n === 1 ? " Programme" : " Programmes")}</div><div style={{ marginTop: "6px", fontSize: "15px" }}>{f.d}</div></div>; })}
          </div>
        </section>
        {warn}
        <section className="wrap" style={{ paddingTop: "40px" }}>
          {head("Every Programme", "IIM Undergraduate Programmes for 2027")}
          <div style={{ overflowX: "auto", marginTop: "16px" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: "900px", fontSize: "15px", color: H }}>
              <thead><tr style={{ background: "#eef0ff" }}>{["IIM", "Programme", "Entrance Route", "Length", "Mode", "Interview", "2027 Status"].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>{rows.map(({ p, r }) => <tr key={p.slug} style={{ borderBottom: "1px solid rgba(30,23,77,.1)" }}>
                <td style={{ ...td, fontWeight: 700, whiteSpace: "nowrap" }}>{p.inst.replace(/^IIM /, "")}</td>
                <td style={td}><a href={"/iim-observatory/" + p.slug} style={{ fontWeight: 800, color: "#4f46e5" }}>{p.prog}</a></td>
                <td style={td}>{FAMS.find((f) => f.f === r.fam)?.t}</td>
                <td style={td}>{tc(p.years)}</td>
                <td style={td}>{r.mode}</td>
                <td style={td}>{r.interview}</td>
                <td style={td}><span style={{ background: STATE[r.state].bg, color: STATE[r.state].c, borderRadius: "99px", padding: "4px 10px", fontSize: "12px", fontWeight: 800, whiteSpace: "nowrap" }}>{STATE[r.state].t}</span></td>
              </tr>)}</tbody>
            </table>
          </div>
          <p style={{ fontSize: "13px", marginTop: "12px" }}>Fees Change Each Year: See Each IIM&apos;s Current Fee Notice. Interview &quot;Check&quot; Means Last Year&apos;s Rules Were Not Clearly Stated.</p>
        </section>
        {src}
      </Frame>
      {crumb("2027 Guide", "/iim-observatory/undergraduate-admissions-2027")}
    </>
  );
}
