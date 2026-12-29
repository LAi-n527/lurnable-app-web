// CUET template (29 Dec 2026): one design for every CUET course page (/cuet/<university>/<course>, ~6,600)
// and university page (/cuet/university/<slug>). Data comes from src/lib/cuetData.ts at request time.
// These pages stay out of Google (noindex), as approved on 22 Dec 2026.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cuetUniversity, type CuetProg, type CuetInst } from "@/lib/cuetData";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

const BASE = "https://lurnable.app";
export const ROBOTS = { index: false, follow: true };
// Names arrive in capitals for many universities: show them in Title Case.
const SMALL = new Set(["OF", "AND", "THE", "FOR", "IN", "AT", "ON", "TO", "&"]);
const ACR = new Set(["IILM", "IIMT", "IIS", "JECRC", "JIS", "TERI", "DIT", "KIET", "HRIT", "TISS", "DTBU", "ICFAI", "NCR", "BLR", "HYD", "MP", "UP", "SRM", "GLA", "CGC", "CMR", "DBS", "BML", "ASBM", "IFTM", "ITM", "AKS", "ICAR", "HNB", "IIT"]);
const tidy = (s: string) => s.replace(/[A-Za-z]+/g, (w) => (ACR.has(w.toUpperCase()) ? w.toUpperCase() : w)).replace(/\(([a-z])/g, (_, c) => "(" + c.toUpperCase()).replace(/-([a-z])/g, (_, c) => "-" + c.toUpperCase()).replace(/\bDR\./g, "Dr.").replace(/\bDr\.(?=[A-Za-z])/g, "Dr. ").replace(/\b(?:[A-Za-z]\.){2,}/g, (m) => m.toUpperCase());
export const uniName = (raw: string) => tidy(uniBase(raw));
const uniBase = (raw: string) => {
  const s = raw.replace(/(\S)\(/g, "$1 (").replace(/\s+/g, " ").trim();
  if (s !== s.toUpperCase()) return s;
  // Keep short abbreviations such as MP, NCR, AP, SRM in capitals.
  const keep = new Set(s.split(/[^A-Z]+/).filter((w) => (w.length >= 2 && w.length <= 4 && !SMALL.has(w) && !/[AEIOU]/.test(w.slice(1)) || ["UPES", "ICFAI", "AIIMS", "IIT", "NIT", "IIIT", "GLA", "VIT", "KIIT", "LNM"].includes(w)) && !["OM", "SHRI", "SRI"].includes(w)));
  return tc(s.toLowerCase()).replace(/[A-Za-z]+/g, (w) => (keep.has(w.toUpperCase()) ? w.toUpperCase() : w));
};
export const progName = (s: string) => s.replace(/^[#*]+\s*/, "").replace(/\s+/g, " ").trim();
export const papers = (p: CuetProg) => (p.cuetPapers.length ? p.cuetPapers.join(", ") : "Not Stated");
const marks = (p: CuetProg) => (p.minimumMarks && p.minimumMarks >= 30 ? p.minimumMarks + "% in Class XII" : "See the Official Wording");
const xii = (p: CuetProg) => (p.classXiiRequirements.length ? p.classXiiRequirements.join(", ") : "Not Stated");
// "25-08-2026" → "25 August 2026"
export const when = (d: string) => { const m = d.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/); return m ? Number(m[1]) + " " + ["January","February","March","April","May","June","July","August","September","October","November","December"][Number(m[2]) - 1] + " " + m[3] : d; };
export const BAND = { t: "Planning for CUET?", d: "UEP Helps Students Choose Papers, Courses & Universities With an Advisor.", prog: "uep" };
const card = (bg: string, c: string, t: string, body: React.ReactNode) => <div style={{ background: bg, borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: c }}>{t}</div><div style={{ fontSize: "16px", marginTop: "8px", color: H }}>{body}</div></div>;
const src = (i: CuetInst, verified: string) => <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Source: NTA CUET (UG) " + i.cycle + " Participating Universities List, Compiled by Lurnable. Last Verified " + verified + ". Always Confirm With the University's Current Notice."}</p></section>;

export async function courseMetadata(u: string, c: string): Promise<Metadata> {
  const d = await cuetUniversity(u);
  const p = d?.programmes.find((x) => x.slug === c);
  if (!d || !p) return { robots: ROBOTS };
  const name = progName(p.name), uni = uniName(d.institution.name);
  return {
    title: { absolute: name + " at " + uni + ": CUET Papers & Eligibility · Lurnable" },
    description: "CUET (UG) papers, Class XII rules & official eligibility wording for " + name + " at " + uni + ".",
    alternates: { canonical: BASE + "/cuet/" + u + "/" + c },
    robots: ROBOTS,
  };
}

export async function CoursePage({ u, c }: { u: string; c: string }) {
  const d = await cuetUniversity(u);
  const p = d?.programmes.find((x) => x.slug === c);
  if (!d || !p) notFound();
  const i = d.institution, uni = uniName(i.name), name = progName(p.name);
  const more = [...d.programmes.filter((x) => x.slug !== p.slug && x.courseFamily === p.courseFamily), ...d.programmes.filter((x) => x.courseFamily !== p.courseFamily)].slice(0, 6);
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], [uni, "/cuet/university/" + i.slug], [name, ""]]} kicker={p.courseFamily + " · CUET (UG) " + p.academicYear} title={name} sub={uni}
        lead="Which CUET Papers to Take, the Class XII Rules & the Official Wording."
        glance={[["CUET Papers", papers(p)], ["Minimum Marks", marks(p)], ["Class XII Subjects", xii(p)], ["University Type", i.type]]}
        ctas={[["Explore CUET Courses", "/cuet"], ["All Courses at This University", "/cuet/university/" + i.slug]]} band={BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
            {card("#eef0ff", "#4f46e5", "Official Eligibility Wording", <p style={{ margin: 0 }}>{p.officialEligibilityWording || "Not Published in the Source."}</p>)}
            {card("#effcd2", "#3d5a00", "CUET Papers to Take", p.cuetPapers.length ? <ul style={{ margin: 0, paddingLeft: "18px" }}>{p.cuetPapers.map((x, k) => <li key={x}>{x + (p.cuetPaperCodes[k] ? " (" + p.cuetPaperCodes[k] + ")" : "")}</li>)}</ul> : <p style={{ margin: 0 }}>Not Stated in the Source.</p>)}
            {card("#fef6e1", "#8a5a00", "Check First", <><p style={{ margin: 0 }}>{p.additionalConditions.length ? "Extra Conditions Apply, Such as Category Relaxations or Alternative Qualifications." : "Rules Change Each Cycle."} Check the University&apos;s Current Notice.</p>{p.sourceUrl && <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "10px", fontWeight: 800, color: "#4f46e5" }}>Open the Official Source →</a>}</>)}
          </div>
        </section>
        {more.length > 0 && <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Keep Comparing</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{"More at " + uni}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "12px", marginTop: "16px" }}>
            {more.map((x, k) => <a key={x.slug} href={"/cuet/" + i.slug + "/" + x.slug} style={{ background: TINT[k % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{progName(x.name)}</span><span style={{ fontSize: "14px" }}>{x.courseFamily}</span></a>)}
          </div>
        </section>}
        {src(i, p.lastVerified)}
      </Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["CUET", BASE + "/cuet"], [uni, BASE + "/cuet/university/" + i.slug], [name, BASE + "/cuet/" + i.slug + "/" + p.slug]])) }} />
    </>
  );
}

export async function uniMetadata(u: string): Promise<Metadata> {
  const d = await cuetUniversity(u);
  if (!d) return { robots: ROBOTS };
  const uni = uniName(d.institution.name);
  return {
    title: { absolute: uni + ": CUET (UG) Courses & Eligibility · Lurnable" },
    description: d.programmes.length + " CUET (UG) courses at " + uni + ", with the CUET papers & Class XII rules for each.",
    alternates: { canonical: BASE + "/cuet/university/" + u },
    robots: ROBOTS,
  };
}

export async function UniPage({ u }: { u: string }) {
  const d = await cuetUniversity(u);
  if (!d) notFound();
  const i = d.institution, uni = uniName(i.name);
  const fams = [...new Set(d.programmes.map((p) => p.courseFamily))].sort();
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], [uni, ""]]} kicker={"CUET (UG) " + i.cycle} title={uni} sub={i.type}
        lead="Every Course This University Fills Through CUET, With the Papers to Take."
        glance={[["CUET Courses", String(d.programmes.length)], ["Course Areas", String(fams.length)], ["University Type", i.type]]}
        ctas={[["Explore CUET Courses", "/cuet"], ["Ask Atri", "/atri-ai"]]} band={BAND}>
        {fams.map((f) => {
          const list = d.programmes.filter((p) => p.courseFamily === f);
          return (
            <section key={f} className="wrap" style={{ paddingTop: "40px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 800 }}>{f + ": " + list.length + (list.length === 1 ? " Course" : " Courses")}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "12px", marginTop: "14px" }}>
                {list.map((x, k) => <a key={x.slug} href={"/cuet/" + i.slug + "/" + x.slug} style={{ background: TINT[k % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{progName(x.name)}</span><span style={{ fontSize: "14px" }}>{"CUET: " + papers(x)}</span></a>)}
              </div>
            </section>
          );
        })}
        {src(i, i.lastVerified)}
      </Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["CUET", BASE + "/cuet"], [uni, BASE + "/cuet/university/" + i.slug]])) }} />
    </>
  );
}
