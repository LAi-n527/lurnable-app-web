// CUET list pages (29 Dec 2026): course areas (/cuet/families, /cuet/family/<slug>), CUET papers
// (/cuet/subjects/<slug>) and the universities list (/cuet/universities), in the same template as the
// CUET course pages. Data: src/lib/cuetData.ts (old app's public CUET API, read-only, cached daily).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cuetFamily, cuetSubject, cuetInstitutions, cuetSlug, type CuetListProg } from "@/lib/cuetData";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";
import { uniName, progName, papers, BAND, ROBOTS } from "@/views/CuetPages";

const BASE = "https://lurnable.app";
const CAP = 120;
const SRC = <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>Source: NTA CUET (UG) 2026-27 Participating Universities Lists, Compiled by Lurnable. Always Confirm With Each University&apos;s Current Notice.</p></section>;
const chip = (t: string, h: string) => <a key={h} href={h} style={{ background: "#eef0ff", color: H, borderRadius: "99px", padding: "8px 14px", fontWeight: 700, fontSize: "14px" }}>{t}</a>;
const ldx = (items: [string, string][]) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", BASE], ["CUET", BASE + "/cuet"], ...items])) }} />;

function Courses({ list, total, title }: { list: CuetListProg[]; total: number; title: string }) {
  const shown = list.slice(0, CAP);
  return (
    <section className="wrap" style={{ paddingTop: "40px" }}>
      <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Courses</div>
      <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{title}</h2>
      {total > shown.length && <p style={{ margin: "6px 0 0" }}>{"Showing " + shown.length + " of " + total.toLocaleString("en-GB") + ". Open a University to See All Its Courses."}</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "12px", marginTop: "16px" }}>
        {shown.map((p, k) => (
          <a key={p.id} href={"/cuet/" + p.institution.slug + "/" + p.slug} style={{ background: TINT[k % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{progName(p.name)}</span>
            <span style={{ fontSize: "14px", color: H }}>{uniName(p.institution.name)}</span>
            <span style={{ fontSize: "13px" }}>{"CUET: " + papers(p)}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export async function familyMetadata(slug: string): Promise<Metadata> {
  const d = await cuetFamily(slug);
  if (!d) return { robots: ROBOTS };
  return { title: { absolute: d.family.name + " Through CUET: Courses & Papers · Lurnable" }, description: d.family.pathwayCount + " " + d.family.name + " courses at " + d.family.institutionCount + " universities through CUET (UG), with the papers to take.", alternates: { canonical: BASE + "/cuet/family/" + slug }, robots: ROBOTS };
}
export async function FamilyPage({ slug }: { slug: string }) {
  const d = await cuetFamily(slug);
  if (!d) notFound();
  const f = d.family;
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], ["Course Areas", "/cuet/families"], [f.name, ""]]} kicker="CUET (UG) 2026-27 · Course Area" title={f.name} sub="Through CUET"
        lead="Every Course in This Area, the Universities That Offer It & the CUET Papers to Take."
        glance={[["Courses", f.pathwayCount.toLocaleString("en-GB")], ["Universities", String(f.institutionCount)], ["CUET Papers Used", String(d.papers.length)]]}
        ctas={[["Explore CUET Courses", "/cuet"], ["All Course Areas", "/cuet/families"]]} band={BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>CUET Papers</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Papers These Courses Ask For</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px" }}>{d.papers.map((p) => chip(p, "/cuet/subjects/" + cuetSlug(p)))}</div>
        </section>
        <Courses list={d.programmes} total={f.pathwayCount} title={f.name + " Courses"} />
        {SRC}
      </Frame>
      {ldx([["Course Areas", BASE + "/cuet/families"], [f.name, BASE + "/cuet/family/" + slug]])}
    </>
  );
}

export async function subjectMetadata(slug: string): Promise<Metadata> {
  const d = await cuetSubject(slug);
  if (!d) return { robots: ROBOTS };
  return { title: { absolute: "CUET " + d.subject.name + " Paper: Which Courses Need It · Lurnable" }, description: d.pathwayCount.toLocaleString("en-GB") + " CUET (UG) courses at " + d.institutionCount + " universities ask for the " + d.subject.name + " paper (code " + d.subject.code + ").", alternates: { canonical: BASE + "/cuet/subjects/" + slug }, robots: ROBOTS };
}
export async function SubjectPage({ slug }: { slug: string }) {
  const d = await cuetSubject(slug);
  if (!d) notFound();
  const s = d.subject;
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], [s.name, ""]]} kicker={"CUET (UG) Paper · Code " + s.code} title={s.name} sub="CUET Paper"
        lead="Which Courses & Universities Ask for This Paper, & What It Is Often Paired With."
        glance={[["Courses", d.pathwayCount.toLocaleString("en-GB")], ["Universities", String(d.institutionCount)], ["Paper Code", String(s.code)]]}
        ctas={[["Explore CUET Courses", "/cuet"], ["All Course Areas", "/cuet/families"]]} band={BAND}>
        {d.relatedPapers.length > 0 && <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Often Taken With</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Papers Paired With {s.name}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px" }}>{d.relatedPapers.map((p) => chip(p, "/cuet/subjects/" + cuetSlug(p)))}</div>
        </section>}
        <Courses list={d.programmes} total={d.pathwayCount} title={"Courses That Ask for " + s.name} />
        {SRC}
      </Frame>
      {ldx([[s.name, BASE + "/cuet/subjects/" + slug]])}
    </>
  );
}

export const universitiesMetadata: Metadata = { title: { absolute: "CUET (UG) Universities 2026-27: Every Participating University · Lurnable" }, description: "Every university that fills courses through CUET (UG) 2026-27, by type: central, state, deemed, private & other government institutions.", alternates: { canonical: BASE + "/cuet/universities" } };
export async function UniversitiesPage() {
  const d = await cuetInstitutions();
  if (!d) notFound();
  const types = [...new Set(d.institutions.map((i) => i.type))].sort();
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], ["Universities", ""]]} kicker="CUET (UG) 2026-27" title="CUET Universities" sub="Every Participating University"
        lead="Find a University, Then See Every Course It Fills Through CUET."
        glance={[["Universities", String(d.institutions.length)], ["University Types", String(types.length)], ["Courses", d.institutions.reduce((a, i) => a + (i.programmePathwayCount || 0), 0).toLocaleString("en-GB")]]}
        ctas={[["Explore CUET Courses", "/cuet"], ["All Course Areas", "/cuet/families"]]} band={BAND}>
        {types.map((t) => {
          const list = d.institutions.filter((i) => i.type === t).sort((a, b) => uniName(a.name).localeCompare(uniName(b.name)));
          return (
            <section key={t} className="wrap" style={{ paddingTop: "40px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 800 }}>{t + ": " + list.length}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "10px", marginTop: "14px" }}>
                {list.map((i, k) => <a key={i.slug} href={"/cuet/university/" + i.slug} style={{ background: TINT[k % TINT.length], borderRadius: "14px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontWeight: 800, color: H }}>{uniName(i.name)}</span><span style={{ fontSize: "13px" }}>{i.programmePathwayCount + (i.programmePathwayCount === 1 ? " Course" : " Courses")}</span></a>)}
              </div>
            </section>
          );
        })}
        {SRC}
      </Frame>
      {ldx([["Universities", BASE + "/cuet/universities"]])}
    </>
  );
}

export const familiesMetadata: Metadata = { title: { absolute: "CUET Course Areas 2026-27: Commerce, Science, Arts & More · Lurnable" }, description: "Browse CUET (UG) courses by area, from Commerce & Finance to Health, Law & Design, with the papers each area asks for.", alternates: { canonical: BASE + "/cuet/families" } };
export async function FamiliesPage() {
  const d = await cuetInstitutions();
  if (!d) notFound();
  const fams = d.filters.families;
  return (
    <>
      <Frame crumbs={[["CUET", "/cuet"], ["Course Areas", ""]]} kicker="CUET (UG) 2026-27" title="CUET Course Areas" sub="Browse Courses by Area"
        lead="Pick an Area to See Its Courses, Universities & the CUET Papers They Ask For."
        glance={[["Course Areas", String(fams.length)], ["Universities", String(d.institutions.length)], ["Cycle", "2026-27"]]}
        ctas={[["Explore CUET Courses", "/cuet"], ["All Universities", "/cuet/universities"]]} band={BAND}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "12px" }}>
            {fams.map((f, k) => <a key={f} href={"/cuet/family/" + cuetSlug(f)} style={{ background: TINT[k % TINT.length], borderRadius: "16px", padding: "18px", font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{f}</a>)}
          </div>
        </section>
        {SRC}
      </Frame>
      {ldx([["Course Areas", BASE + "/cuet/families"]])}
    </>
  );
}
