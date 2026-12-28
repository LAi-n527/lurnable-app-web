// Grammar Schools hub (28 Dec 2026): replaces the old app's /grammar-schools landing page only.
// The directory, school profiles, route finder & compare pages (/grammar-schools/*) are not rebuilt here:
// they read the old app's school data and still fall through to it.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";

const CHECKED = "28 December 2026";
export const metadata: Metadata = withSeo({
  title: { absolute: "Grammar Schools in England 2028 Entry: 11+ Dates & How Selection Works · Lurnable" },
  description: "England's 163 state grammar schools: how the 11+ works, the key dates for September 2028 entry, & a directory of every school & its selection route.",
  alternates: { canonical: "https://lurnable.app/grammar-schools" },
});
const card = (bg: string, c: string, t: string, d: string) => <div style={{ background: bg, borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: c }}>{t}</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{d}</p></div>;
const DATES: [string, string][] = [
  ["Spring–Summer 2027", "Register for Your Area's 11+ (Year 5). Deadlines Vary by Area."],
  ["September 2027", "Most 11+ Tests Are Sat Early in Year 6."],
  ["October 2027", "Results Usually Arrive Before the Application Deadline."],
  ["31 October 2027", "Apply for Secondary School Through Your Local Council."],
  ["1 March 2028", "National Offer Day for Secondary Places."],
];
const TOOLS: [string, string, string][] = [
  ["Find a School", "/grammar-schools/search", "All 163 Schools by Area"],
  ["Understand Your Area's Test", "/grammar-schools/admissions-route-finder", "How Selection Works Locally"],
  ["Compare Schools", "/grammar-schools/compare", "Side by Side"],
  ["After GCSEs", "/post-16", "Sixth Form & Other Routes"],
];
export default function Page() {
  return (
    <>
      <Frame crumbs={[["Free Tools", "/games"], ["Grammar Schools", ""]]} kicker="England · Entry in September 2028" title="Grammar Schools" sub="How the 11+ Works & When to Apply"
        lead="Understand Selection, Find Schools Near You & Know Every Date That Matters."
        glance={[["State Grammar Schools", "163"], ["11+ Usually Sat", "September, Year 6"], ["Offer Day", "1 March 2028"]]}
        ctas={[["Find a School", "/grammar-schools/search"], ["Understand Your Area's Test", "/grammar-schools/admissions-route-finder"]]}
        band={{ t: "Planning Secondary School?", d: "UCP Helps Families Plan Subjects, Schools & Careers From Age 11, With an Advisor.", prog: "ucp" }}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
            {card("#eef0ff", "#4f46e5", "How Selection Works", "Grammar Schools Choose Pupils by an 11+ Test. Some Areas Run One Shared Test; Other Schools Set Their Own.")}
            {card("#effcd2", "#3d5a00", "Passing Isn't a Place", "A Pass Makes a Child Eligible. Places Then Go by Each School's Rules, Such as Score Rank or Distance.")}
            {card("#fef6e1", "#8a5a00", "Check First", "Each School or Council Publishes Its Own Rules & Dates Every Year. Read Them Before You Register.")}
          </div>
        </section>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Key Dates</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>For Entry in September 2028</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "12px", marginTop: "16px" }}>
            {DATES.map(([d, t], i) => <div key={d} style={{ background: TINT[i % TINT.length], borderRadius: "16px", padding: "16px 18px" }}><div style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{d}</div><div style={{ fontSize: "14px", marginTop: "4px" }}>{t}</div></div>)}
          </div>
        </section>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Explore</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>The Grammar Schools Directory</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "12px", marginTop: "16px" }}>
            {TOOLS.map(([t, h, d], i) => <a key={h} href={h} style={{ background: TINT[(i + 2) % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{t}</span><span style={{ fontSize: "14px" }}>{d}</span></a>)}
          </div>
        </section>
        <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Sources: GOV.UK & the School Admissions Code. Checked " + CHECKED + ". Dates Are the Usual Pattern: Always Confirm With Your School or Council."}</p></section>
      </Frame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Grammar Schools", "https://lurnable.app/grammar-schools"]])) }} />
    </>
  );
}
