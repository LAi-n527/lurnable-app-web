// UCAT pages (28 Dec 2026): replace the old app's /ucat/... detail pages at the same addresses.
// Data: src/lib/medSchools.ts (UCAT final statistics & each university's published figures).
// Rule: a past threshold is never shown as a future cut-off; every score keeps its own scale.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { MED_SCHOOLS, MED_THRESHOLDS, UCAT_STATS, type MedCourse, type MedSchool, type MedThreshold } from "@/lib/medSchools";
import { Frame, Thresholds, CheckFirst, H, TINT, clean, tests, interview, day, sjtRule, ld } from "@/views/MedSchoolPage";
import { tc } from "@/views/CollegeProfileView";

type Entry = { s: MedSchool; c: MedCourse; slug: string };
export const UCAT_COURSES: Entry[] = MED_SCHOOLS.flatMap((s) => s.courses.filter((c) => /UCAT/.test(c.tests)).map((c) => ({ s, c, slug: s.slug + "-" + (c.code ? c.code.toLowerCase() : c.slug.split("-").slice(-2).join("-")) })));
const S26 = UCAT_STATS.find((x) => x.test_year === 2026)!;
const S25 = UCAT_STATS.find((x) => x.test_year === 2025)!;
const DEC = (st: typeof S26) => [st.d1, st.d2, st.d3, st.d4, st.d5, st.d6, st.d7, st.d8, st.d9];
const n = (x: number) => x.toLocaleString("en-GB");
const SRC26 = <a href={S26.source_url} target="_blank" rel="noopener noreferrer" style={{ color: "#4f46e5", fontWeight: 700 }}>UCAT 2026 Test Statistics</a>;
const SRC25 = <a href={S25.source_url} target="_blank" rel="noopener noreferrer" style={{ color: "#4f46e5", fontWeight: 700 }}>UCAT 2025 Test Statistics</a>;
const BANDS: [string, number, number][] = [["1600-1690", 1600, 1690], ["1700-1790", 1700, 1790], ["1800-1890", 1800, 1890], ["1900-1990", 1900, 1990], ["2000-2090", 2000, 2090], ["2100-2190", 2100, 2190], ["2200-2290", 2200, 2290], ["2300-2390", 2300, 2390], ["2400-plus", 2400, 2700]];
const crumb = (label: string): [string, string][] => [["UCAT", "/ucat"], [label, ""]];
const page = (title: string, desc: string, path: string) => withSeo({ title: { absolute: title + " · Lurnable" }, description: desc, alternates: { canonical: "https://lurnable.app" + path } });
const crumbLd = (label: string, path: string) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["UCAT", "https://lurnable.app/ucat"], [label, "https://lurnable.app" + path]])) }} />;
const Sec = ({ k, t, children, sub }: { k?: string; t: string; sub?: string; children: React.ReactNode }) => (
  <section className="wrap" style={{ paddingTop: "40px" }}>{k && <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>{k}</div>}<h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{t}</h2>{sub && <p style={{ fontSize: "15px", margin: "8px 0 0", maxWidth: "720px" }}>{sub}</p>}{children}</section>
);
const Note = ({ children }: { children: React.ReactNode }) => <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{children}</p></section>;
const Cards = ({ items }: { items: { h: string; t: string; d: string }[] }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "12px", marginTop: "16px" }}>
    {items.map((x, i) => <a key={x.h} href={x.h} style={{ background: TINT[i % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{x.t}</span><span style={{ fontSize: "14px" }}>{x.d}</span></a>)}
  </div>
);
const Table = ({ head, rows }: { head: string[]; rows: (string | React.ReactNode)[][] }) => (
  <div style={{ overflowX: "auto", marginTop: "14px", border: "1.5px solid #eeecf6", borderRadius: "18px" }}>
    <table style={{ width: "100%", minWidth: head.length > 3 ? "620px" : "0", fontSize: "15px", borderCollapse: "separate", borderSpacing: 0 }}>
      <thead><tr>{head.map((t) => <th key={t} scope="col" style={{ textAlign: "left", padding: "11px 12px", background: "#f7f6fc", color: H, fontSize: "14px" }}>{t}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ padding: "11px 12px", borderBottom: "1px solid #eeecf6", color: j === 0 ? H : undefined, fontWeight: j === 0 ? 700 : undefined }}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
const label = (e: Entry) => e.c.title + (e.c.code ? " (" + e.c.code + ")" : "");
const minimums = () => MED_THRESHOLDS.filter((t) => t.year === 2027 && t.scale === 2700 && /minimum|floor/i.test(t.type));
const entryFor = (t: MedThreshold) => UCAT_COURSES.find((e) => e.s.name === t.inst && e.c.code === t.code);
const where = (score: number, st: typeof S26) => { const d = DEC(st); const i = d.findIndex((x) => score < x); return i === -1 ? "Above the 90th Percentile" : i === 0 ? "Below the 10th Percentile" : "Between the " + i * 10 + "th & " + (i + 1) * 10 + "th Percentile"; };

export function ucatSchoolPage(slug: string) {
  const e = UCAT_COURSES.find((x) => x.slug === slug)!;
  const path = "/ucat/medical-schools/" + slug;
  const metadata: Metadata = page("UCAT for " + e.s.name + " " + (e.c.code || "Medicine") + ": 2027 Entry", "How " + e.s.name + " uses the UCAT for " + label(e) + " (2027 entry): " + (e.c.use || "test use") + " SJT rule, interview style & published UCAT figures, with sources.", path);
  const sjt = sjtRule(e.s, e.c);
  function Page() {
    return (<>
      <Frame crumbs={[["UCAT", "/ucat"], ["UCAT by Medical School", "/ucat/medical-schools"], [e.s.name, ""]]} kicker="UCAT · 2027 Entry" title={"UCAT for " + e.s.name} sub={label(e)}
        lead={"How This Course Uses the UCAT, Its SJT Rule & Any UCAT Figures the University Has Published."}
        glance={[["Admissions Test", tests(e.c)], ["SJT Rule", sjt ? clean(sjt) : "None Published"], ["Interview", interview(e.c)], ["Course Length", e.c.years + " Years"]]}>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
            <div style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>How the UCAT Is Used</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{e.c.use ? clean(e.c.use) : "Not Stated. Check the Official Course Page."}</p></div>
            <div style={{ background: "#effcd2", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#3d5a00" }}>Where Scores Sat in 2026</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{"Middle Score " + n(S26.d5) + "; Top 10% Scored " + n(S26.d9) + " or More"}</p><a href="/ucat/deciles" style={{ display: "inline-block", marginTop: "10px", fontWeight: 800, color: "#4f46e5" }}>{"See All Deciles →"}</a></div>
            <div style={{ background: "#fef6e1", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#8a5a00" }}>The Course</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{tc(e.c.type) + " · " + e.c.years + " Years · Starts " + e.c.start}</p><a href={"/medical-schools/" + e.s.slug + "/" + e.c.slug} style={{ display: "inline-block", marginTop: "10px", fontWeight: 800, color: "#4f46e5" }}>{"See the Course →"}</a></div>
          </div>
        </section>
        <Thresholds list={MED_THRESHOLDS.filter((t) => t.inst === e.s.name && t.code === e.c.code)} />
        <CheckFirst c={e.c} />
        <Note>{"Sources: "}<a href={e.c.msc} target="_blank" rel="noopener noreferrer" style={{ color: "#4f46e5", fontWeight: 700 }}>Medical Schools Council Course Page</a>{" (Checked " + day(e.c.checked) + ") · "}{SRC26}.</Note>
      </Frame>{crumbLd(e.s.name, path)}</>);
  }
  return { metadata, Page };
}

export function ucatIndexPage() {
  const metadata = page("UCAT by Medical School: 2027 Entry", "Every UK medicine course that uses the UCAT for 2027 entry, with how each uses it, SJT rules and published UCAT figures.", "/ucat/medical-schools");
  const groups = MED_SCHOOLS.map((s) => ({ s, list: UCAT_COURSES.filter((e) => e.s.slug === s.slug) })).filter((g) => g.list.length);
  function Page() {
    return (<>
      <Frame crumbs={crumb("UCAT by Medical School")} kicker="UCAT · 2027 Entry" title="UCAT by Medical School" sub={UCAT_COURSES.length + " Courses, " + groups.length + " Schools"} lead="Pick a Course to See How It Uses the UCAT & Any Published Figures."
        glance={[["Courses Using the UCAT", String(UCAT_COURSES.length)], ["Medical Schools", String(groups.length)], ["2026 Middle Score", n(S26.d5)], ["Scale", "Out of 2,700"]]}>
        <Sec k="All Courses" t="Choose a Course">
          <Cards items={UCAT_COURSES.map((e) => ({ h: "/ucat/medical-schools/" + e.slug, t: e.s.name, d: label(e) }))} />
        </Sec>
        <Note>{"Sources: Medical Schools Council Course List for 2027 Entry · "}{SRC26}.</Note>
      </Frame>{crumbLd("UCAT by Medical School", "/ucat/medical-schools")}</>);
  }
  return { metadata, Page };
}

export function ucatScorePage(band: string) {
  const [, lo, hi] = BANDS.find((b) => b[0] === band)!;
  const nice = hi >= 2700 ? n(lo) + " or More" : n(lo) + "–" + n(hi);
  const path = "/ucat/scores/" + band;
  const metadata = page("UCAT Score " + nice + ": Is It Good?", "A UCAT of " + nice + " in 2026: where it sits against all " + n(S26.candidates || 0) + " tests, and which medicine courses publish a 2027 minimum at or below it.", path);
  const mins = minimums().sort((a, b) => a.score - b.score);
  const ok = mins.filter((t) => t.score <= lo), above = mins.filter((t) => t.score > lo);
  const mrow = (t: MedThreshold) => { const e = entryFor(t); return [e ? <a href={"/ucat/medical-schools/" + e.slug} style={{ color: H }}>{t.inst + " " + t.code}</a> : t.inst + " " + t.code, <b>{n(t.score)}</b>, clean(t.group)]; };
  function Page() {
    return (<>
      <Frame crumbs={[["UCAT", "/ucat"], ["UCAT Scores", "/ucat/deciles"], [nice, ""]]} kicker="UCAT Score Guide" title={"A UCAT of " + nice} sub={"Out of 2,700 · 2026 Test"} lead={"Where This Score Sat in 2026, & Which Courses Publish a 2027 Minimum at or Below It."}
        glance={[["In 2026", where(lo, S26)], ["In 2025", where(lo, S25)], ["2026 Middle Score", n(S26.d5)], ["2026 Tests", n(S26.candidates || 0)]]}>
        <Sec k="Published Minimums, 2027 Entry" t="Courses With a Minimum at or Below This Score" sub="Meeting a Minimum Doesn't Guarantee an Interview: Most Schools Also Rank by Score & Weigh Grades.">
          {ok.length ? <Table head={["Course", "Minimum", "Applies To"]} rows={ok.map(mrow)} /> : <p style={{ fontSize: "15px", marginTop: "12px" }}>{"None of the Published 2027 Minimums Is This Low."}</p>}
        </Sec>
        {above.length > 0 && <Sec t="Courses With a Higher Published Minimum"><Table head={["Course", "Minimum", "Applies To"]} rows={above.map(mrow)} /></Sec>}
        <Sec k="Every Course" t="Check How Each School Uses the UCAT" sub="Many Schools Don't Publish a Fixed Minimum. See Each Course's Page."><Cards items={[{ h: "/ucat/medical-schools", t: "UCAT by Medical School", d: UCAT_COURSES.length + " Courses" }, { h: "/ucat/deciles", t: "UCAT Deciles", d: "2026 & 2025 Side by Side" }, { h: "/ucat/cut-offs", t: "Published UCAT Figures", d: "Every Threshold We Hold, With Sources" }]} /></Sec>
        <Note>{"Sources: "}{SRC26}{" · "}{SRC25}{" · Each University's Published 2027 Minimum. Minimums Are Shown Only Where a University Publishes One."}</Note>
      </Frame>{crumbLd(nice, path)}</>);
  }
  return { metadata, Page };
}

const pcts = (st: typeof S26) => [st.sjt_band1_pct, st.sjt_band2_pct, st.sjt_band3_pct, st.sjt_band4_pct];
export function ucatSjtPage(band?: number) {
  const path = "/ucat/sjt" + (band ? "/band-" + band : "");
  const title = band ? "UCAT SJT Band " + band : "UCAT SJT Bands";
  const metadata = page(title + ": 2026 Results & What Schools Say", band ? "How many candidates got SJT Band " + band + " in the 2026 UCAT (" + pcts(S26)[band - 1] + "%), and which medicine courses publish an SJT rule naming Band " + band + "." : "UCAT Situational Judgement bands 1 to 4: the share of candidates in each band in 2026 and 2025, and how medical schools use them.", path);
  const rules = UCAT_COURSES.map((e) => ({ e, r: sjtRule(e.s, e.c) })).filter((x) => x.r && (!band || new RegExp("band\\s*" + band, "i").test(x.r)));
  function Page() {
    return (<>
      <Frame crumbs={band ? [["UCAT", "/ucat"], ["SJT Bands", "/ucat/sjt"], ["Band " + band, ""]] : crumb("SJT Bands")} kicker="UCAT Situational Judgement" title={title} sub="Band 1 Is the Highest"
        lead={band ? pcts(S26)[band - 1] + "% of 2026 Candidates Got Band " + band + "." : "The SJT Is Scored in Four Bands; Some Schools Set Rules on Them."}
        glance={band ? [["2026 Candidates in Band", pcts(S26)[band - 1] + "%"], ["2025 Candidates in Band", pcts(S25)[band - 1] + "%"], ["Courses Naming This Band", String(rules.length)]] : [1, 2, 3, 4].map((b) => ["Band " + b + ", 2026", pcts(S26)[b - 1] + "%"] as [string, string])}>
        <Sec k="All Bands" t="How Candidates Were Spread"><Table head={["Band", "2026", "2025"]} rows={[1, 2, 3, 4].map((b) => [<a href={"/ucat/sjt/band-" + b} style={{ color: H }}>{"Band " + b}</a>, pcts(S26)[b - 1] + "%", pcts(S25)[b - 1] + "%"])} /></Sec>
        <Sec k="School Rules" t={band ? "Courses That Name Band " + band : "Courses With a Published SJT Rule"} sub="Rules Change Each Year. Check the Course Page Before You Apply.">
          {rules.length ? <Table head={["Course", "Published Rule"]} rows={rules.map(({ e, r }) => [<a href={"/ucat/medical-schools/" + e.slug} style={{ color: H }}>{e.s.name + " " + (e.c.code || "")}</a>, clean(r)])} /> : <p style={{ fontSize: "15px", marginTop: "12px" }}>{"No Course in Our Data Names This Band in a Published Rule."}</p>}
        </Sec>
        <Note>{"Sources: "}{SRC26}{" · "}{SRC25}{" · Medical Schools Council & University Course Pages."}</Note>
      </Frame>{crumbLd(title, path)}</>);
  }
  return { metadata, Page };
}

export function ucatDecilesPage() {
  const metadata = page("UCAT Deciles 2026 vs 2025", "UCAT 2026 final deciles (" + n(S26.candidates || 0) + " tests, mean " + n(S26.mean) + ") side by side with 2025, out of 2,700. See where your score sits.", "/ucat/deciles");
  function Page() {
    return (<>
      <Frame crumbs={crumb("Deciles")} kicker="UCAT Statistics" title="UCAT Deciles" sub="2026 vs 2025 · Out of 2,700" lead="See Where a Score Sits Against Everyone Who Took the Test."
        glance={[["2026 Tests", n(S26.candidates || 0)], ["2026 Mean", n(S26.mean)], ["2025 Mean", n(S25.mean)], ["2026 Top 10% From", n(S26.d9)]]}>
        <Sec k="Total Score" t="Decile by Decile"><Table head={["Percentile", "2026", "2025"]} rows={DEC(S26).map((v, i) => [(i + 1) * 10 + "th", n(v), n(DEC(S25)[i])])} /></Sec>
        <Sec k="Score Bands" t="Look Up a Score"><Cards items={BANDS.map(([b, lo, hi]) => ({ h: "/ucat/scores/" + b, t: hi >= 2700 ? n(lo) + "+" : n(lo) + "–" + n(hi), d: where(lo, S26) + " in 2026" }))} /></Sec>
        <Note>{"Sources: "}{SRC26}{" (Final, Valid to " + day(S26.as_of) + ") · "}{SRC25}{". 2025 Was the First Year Without Abstract Reasoning, So Compare Only With 2025 Onwards."}</Note>
      </Frame>{crumbLd("Deciles", "/ucat/deciles")}</>);
  }
  return { metadata, Page };
}

export function ucat2026Page() {
  const metadata = page("UCAT 2026 Results: Mean, Deciles & SJT", "UCAT 2026 final statistics: " + n(S26.candidates || 0) + " tests, mean " + n(S26.mean) + " out of 2,700, top 10% from " + n(S26.d9) + ", and SJT bands. Compared with 2025.", "/ucat/2026");
  function Page() {
    return (<>
      <Frame crumbs={crumb("2026 Results")} kicker="UCAT Statistics" title="UCAT 2026 Results" sub="Final Figures" lead={"The 2026 Mean Was " + n(S26.mean) + ", Up From " + n(S25.mean) + " in 2025."}
        glance={[["Tests Taken", n(S26.candidates || 0)], ["Mean Score", n(S26.mean) + " / 2,700"], ["Middle Score", n(S26.d5)], ["SJT Band 1", S26.sjt_band1_pct + "%"]]}>
        <Sec k="Total Score" t="2026 at a Glance"><Table head={["Measure", "2026", "2025"]} rows={[["Mean", n(S26.mean), n(S25.mean)], ["10th Percentile", n(S26.d1), n(S25.d1)], ["Middle (50th)", n(S26.d5), n(S25.d5)], ["90th Percentile", n(S26.d9), n(S25.d9)]]} /></Sec>
        <Sec k="More" t="Keep Exploring"><Cards items={[{ h: "/ucat/deciles", t: "All Deciles", d: "2026 vs 2025" }, { h: "/ucat/sjt", t: "SJT Bands", d: "How Candidates Were Spread" }, { h: "/ucat/medical-schools", t: "UCAT by Medical School", d: UCAT_COURSES.length + " Courses" }]} /></Sec>
        <Note>{"Sources: "}{SRC26}{" (Final, Valid to " + day(S26.as_of) + ") · "}{SRC25}{"."}</Note>
      </Frame>{crumbLd("2026 Results", "/ucat/2026")}</>);
  }
  return { metadata, Page };
}

export function ucatCutoffsPage() {
  const metadata = page("UCAT Cut-Offs & Thresholds: Published Figures", "Every published UCAT minimum and past interview threshold we hold, with its scale and source. Past thresholds are a guide, not next year's cut-off.", "/ucat/cut-offs");
  const list = [...MED_THRESHOLDS].sort((a, b) => a.inst.localeCompare(b.inst) || b.year - a.year);
  function Page() {
    return (<>
      <Frame crumbs={crumb("Published Figures")} kicker="UCAT Thresholds" title="UCAT Cut-Offs" sub="Published Figures, With Sources" lead="Few Schools Publish a Fixed Cut-Off. Here Is Every Figure We Hold, Labelled Honestly."
        glance={[["Figures Listed", String(list.length)], ["2027 Published Minimums", String(minimums().length)], ["Today's Scale", "Out of 2,700"], ["Older Scale", "Out of 3,600"]]}>
        <Sec k="Every Figure" t="By University" sub="Past Thresholds Are Not Next Year's Cut-Off. Scores on Different Scales Can't Be Compared.">
          <Table head={["University", "Course", "Entry Year", "Score", "What It Is"]} rows={list.map((t) => { const e = entryFor(t); return [e ? <a href={"/ucat/medical-schools/" + e.slug} style={{ color: H }}>{t.inst}</a> : t.inst, t.code, String(t.year), <span><a href={t.url} target="_blank" rel="noopener noreferrer" style={{ color: H, fontWeight: 800 }}>{n(t.score)}</a>{" / " + n(t.scale)}</span>, clean(t.type) + " · " + clean(t.group)]; })} />
        </Sec>
        <Note>{"Each Score Links to Its Source. Schools Not Listed Haven't Published a Figure We Could Verify."}</Note>
      </Frame>{crumbLd("Published Figures", "/ucat/cut-offs")}</>);
  }
  return { metadata, Page };
}

export function ucatGradPage() {
  const list = UCAT_COURSES.filter((e) => /graduate/i.test(e.c.type));
  const metadata = page("UCAT for Graduate-Entry Medicine: 2027 Courses", list.length + " graduate-entry medicine courses that use the UCAT for 2027 entry, with each course's test rules (some also accept GAMSAT).", "/ucat/graduate-entry");
  function Page() {
    return (<>
      <Frame crumbs={crumb("Graduate Entry")} kicker="UCAT · Graduate Entry" title="UCAT for Graduate Entry" sub="2027 Entry" lead="Graduate-Entry Medicine Courses That Use the UCAT; Some Also Accept the GAMSAT."
        glance={[["Courses", String(list.length)], ["Typical Length", "4 Years"], ["2026 Middle Score", n(S26.d5)]]}>
        <Sec k="Courses" t="Graduate-Entry Courses Using the UCAT"><Table head={["Course", "Tests", "How the Test Is Used"]} rows={list.map((e) => [<a href={"/ucat/medical-schools/" + e.slug} style={{ color: H }}>{e.s.name + " " + (e.c.code || "")}</a>, tests(e.c), e.c.use ? clean(e.c.use) : "Not Stated"])} /></Sec>
        <Note>{"Source: Medical Schools Council Course List for Autumn 2027 Entry."}</Note>
      </Frame>{crumbLd("Graduate Entry", "/ucat/graduate-entry")}</>);
  }
  return { metadata, Page };
}

export const UCAT_SCORE_BANDS = BANDS.map((b) => b[0]);
