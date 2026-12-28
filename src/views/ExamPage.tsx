// Entrance exam pages (28 Dec 2026): replace the old app's /entrance-exam/<CODE> pages.
// Data: src/lib/exams.ts, generated from the approved Entrance Exams hub data by scripts/exams/build-exam-pages.py.
// Exams the hub does not list (the IIM-only tests) are not built here and still fall through to the old app.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { EXAMS, EXAMS_CHECKED } from "@/lib/exams";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

const AREA: Record<string, [string, string]> = {
  eng: ["Engineering", "Entry to Engineering & Technology Degrees."],
  med: ["Medicine & Health", "Entry to Medicine, Dentistry & Health Courses."],
  law: ["Law", "Entry to Law Degrees."],
  mgmt: ["Management", "Entry to Business & Management Programmes."],
  design: ["Design & Architecture", "Entry to Design, Fashion & Architecture Programmes."],
  other: ["General & Language", "Entry to Universities, Services & Study Abroad."],
};
const LEVEL: Record<string, string> = { national: "India · National", state: "India · State", international: "International" };
const CTA: Record<string, [string, string]> = {
  eng: ["Which IITs Could I Reach?", "/iit-predictor"],
  med: ["Check My Medicine Chances", "/medicine-chances"],
  mgmt: ["Which IIMs Could I Reach?", "/iim-predictor"],
};
// Facts the hub data does not carry yet.
const NOTE: Record<string, string> = {
  BMAT: "BMAT Has Ended: It Was Last Sat in 2024, & UK Medical Schools That Used It Now Ask for UCAT.",
};
const t = (s: string) => tc(s.replace(/\.$/, ""));

export function examPage(code: string) {
  const x = EXAMS.find((e) => e.c === code)!;
  const path = "/entrance-exam/" + x.c;
  const [area, what] = AREA[x.a] || AREA.other;
  const metadata: Metadata = withSeo({
    title: { absolute: x.n + " 2027: Eligibility, Fee & Official Website · Lurnable" },
    description: x.f + " (" + x.n + "), run by " + x.b + ". Who can sit it, the fee & the official website, plus similar " + area.toLowerCase() + " exams.",
    alternates: { canonical: "https://lurnable.app" + path },
  });
  const more = EXAMS.filter((e) => e.a === x.a && e.c !== x.c).sort((a, b) => (a.l === x.l ? 0 : 1) - (b.l === x.l ? 0 : 1)).slice(0, 6);
  const cta = CTA[x.a] || ["Ask Atri", "/atri-ai"];
  const note = NOTE[x.c];
  function Page() {
    return (
      <>
        <Frame crumbs={[["Entrance Exams", "/entrance-exams"], [x.n, ""]]} kicker={area + " Exam · " + LEVEL[x.l]} title={x.n} sub={t(x.f)}
          lead={"Who Can Sit It, What It Costs & Where to Register."}
          glance={[["Conducted By", t(x.b)], ["Level", LEVEL[x.l]], ["Fee", t(x.fee)]]}
          ctas={[cta, ["All Entrance Exams", "/entrance-exams"]]}
          band={{ t: "Planning Your Exams?", d: "UEP Helps Students Choose Tests, Plan Preparation & Apply With an Advisor.", prog: "uep" }}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            {note && <p style={{ background: "#fde8e8", color: "#8a1c1c", borderRadius: "16px", padding: "14px 18px", fontWeight: 700, margin: "0 0 14px" }}>{note}</p>}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
              <div style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Who Can Sit It</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{t(x.el)}</p></div>
              <div style={{ background: "#effcd2", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#3d5a00" }}>What It Leads To</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{what}</p></div>
              <div style={{ background: "#fef6e1", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#8a5a00" }}>Dates & Registration</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{"Dates & Fees Change Each Cycle: Check the 2027 Notice on the Official Website."}</p><a href={x.u} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "10px", fontWeight: 800, color: "#4f46e5" }}>{"Official " + x.n + " Website →"}</a></div>
            </div>
          </section>
          {more.length > 0 && <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Keep Comparing</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{"More " + area + " Exams"}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "12px", marginTop: "16px" }}>
              {more.map((e, i) => <a key={e.c} href={"/entrance-exam/" + e.c} style={{ background: TINT[i % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{e.n}</span><span style={{ fontSize: "14px" }}>{t(e.f)}</span></a>)}
            </div>
          </section>}
          <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Source: Official Exam Websites, Recorded by Lurnable. Checked " + EXAMS_CHECKED + ". Always Confirm With the Exam Body Before You Apply."}</p></section>
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Entrance Exams", "https://lurnable.app/entrance-exams"], [x.n, "https://lurnable.app" + path]])) }} />
      </>
    );
  }
  return { metadata, Page };
}
