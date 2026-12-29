// IIM-only entrance test pages (29 Dec 2026): the 5 /entrance-exam/<CODE> addresses the Entrance Exams hub
// does not list. Built from the approved IIM programme data (src/lib/iim.ts): each lists the IIM programmes
// whose entrance route names the test.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { IIM_PROGS, IIM_CHECKED } from "@/lib/iim";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

const TESTS: Record<string, { n: string; f: string; by: string; re: RegExp }> = {
  IPMAT: { n: "IPMAT", f: "Integrated Programme in Management Aptitude Test", by: "IIM Indore & IIM Rohtak (Separate Tests)", re: /(^|[^J])IPM(AT| Aptitude| AT)/i },
  JIPMAT: { n: "JIPMAT", f: "Joint Integrated Programme in Management Admission Test", by: "NTA, for IIM Jammu & IIM Bodh Gaya", re: /JIPMAT/i },
  "IIMB-UG-ADMISSIONS-TEST": { n: "IIMB UG Admissions Test", f: "IIM Bangalore Undergraduate Admissions Test", by: "IIM Bangalore", re: /IIMB UG Admissions Test/i },
  "IIMK-BMS-APTITUDE-TEST": { n: "IIMK BMS Aptitude Test", f: "IIM Kozhikode BMS Aptitude Test", by: "IIM Kozhikode", re: /IIMK BMS/i },
  "IIM-UG-JEE-ROUTES": { n: "JEE Routes to IIM Degrees", f: "IIM Undergraduate Programmes Through JEE Main or Advanced", by: "NTA (JEE Main) & the IITs (JEE Advanced)", re: /JEE/i },
};
export const IIM_TEST_CODES = Object.keys(TESTS);

export function iimExamPage(code: string) {
  const t = TESTS[code];
  const progs = IIM_PROGS.filter((p) => t.re.test(p.entry));
  const iims = new Set(progs.map((p) => p.inst)).size;
  const path = "/entrance-exam/" + code;
  const metadata: Metadata = withSeo({
    title: { absolute: t.n + " 2027: Which IIM Programmes Use It · Lurnable" },
    description: t.f + ": the " + progs.length + " IIM undergraduate programme" + (progs.length === 1 ? "" : "s") + " that use it, with each one's 2027 admission status.",
    alternates: { canonical: "https://lurnable.app" + path },
  });
  function Page() {
    return (
      <>
        <Frame crumbs={[["Entrance Exams", "/entrance-exams"], [t.n, ""]]} kicker="Management Exam · India · IIM Undergraduate" title={t.n} sub={t.f}
          lead="Which IIM Programmes Use This Test, & Where Each One Stands for 2027."
          glance={[["Conducted By", t.by], ["IIM Programmes", String(progs.length)], ["IIMs", String(iims)]]}
          ctas={[["Which IIMs Could I Reach?", "/iim-predictor"], ["All IIM Programmes", "/iim-observatory"]]}
          band={{ t: "Planning for an IIM?", d: "UEP Helps Students Plan Tests, Applications & Interviews With an Advisor.", prog: "uep" }}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <p style={{ background: "#fef6e1", color: H, borderRadius: "16px", padding: "14px 18px", fontWeight: 700, margin: 0 }}>A Test Score Doesn&apos;t Apply for You: Most IIMs Also Need Their Own Application. Check Both Steps.</p>
          </section>
          <section className="wrap" style={{ paddingTop: "30px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Programmes</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{"IIM Programmes That Use " + t.n}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "12px", marginTop: "16px" }}>
              {progs.map((p, i) => (
                <a key={p.slug} href={"/iim-observatory/" + p.slug} style={{ background: TINT[i % TINT.length], borderRadius: "16px", padding: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{p.prog}</span>
                  <span style={{ fontSize: "14px", color: H }}>{p.inst + " · " + tc(p.years.replace(/\.$/, ""))}</span>
                  <span style={{ fontSize: "13px" }}>{"Route: " + tc(p.entry.replace(/\.$/, ""))}</span>
                </a>
              ))}
            </div>
          </section>
          <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Source: Each IIM's Official Undergraduate Admission Pages, Compiled by Lurnable. Checked " + IIM_CHECKED + ". Always Confirm With the Institute."}</p></section>
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Entrance Exams", "https://lurnable.app/entrance-exams"], [t.n, "https://lurnable.app" + path]])) }} />
      </>
    );
  }
  return { metadata, Page };
}
