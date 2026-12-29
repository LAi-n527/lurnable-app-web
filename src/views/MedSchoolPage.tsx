// Medical school & course pages (28 Dec 2026): replace the old app's /medical-schools/<school> and
// /medical-schools/<school>/<course> pages. Data: src/lib/medSchools.ts (generated; MSC 2027 list & UCAT sources).
// Grades & fees are not shown: they aren't field-verified yet, so every page sends families to the official source.
import type { Metadata } from "next";
import { AtlasWhen } from "@/components/AtlasSale";
import { withSeo } from "@/lib/seo";
import { MED_SCHOOLS, MED_THRESHOLDS, type MedSchool, type MedCourse } from "@/lib/medSchools";
import { tc } from "@/views/CollegeProfileView";

export const H = "#1e174d";
export const TINT = ["#eef0ff", "#effcd2", "#fef6e1", "#fdeee8", "#e6f6f3", "#f3efff"];
export const row = { display: "flex", justifyContent: "space-between", gap: "12px", padding: "11px 0", borderBottom: "1px solid #eeecf6", fontSize: "15px" } as const;
export const clean = (s: string) => tc((s || "").replace(/\s*\|\s*/g, ", ").replace(/\.$/, ""));
export const tests = (c: MedCourse) => (!c.tests || /^none/i.test(c.tests) ? "Not Stated" : clean(c.tests));
export const interview = (c: MedCourse) => (c.interview ? clean(c.interview) : "Not Stated");
const verified = (c: MedCourse) => c.status === "MSC 2027 verified";
export const yrs = (n: number) => n + (n === 1 ? " Year" : " Years");
export const ctype = (t: string) => (t === "Gateway/Foundation" ? "Gateway & Foundation" : tc(t));
export const day = (iso: string) => { const d = new Date(iso + "T12:00:00Z"); return isNaN(+d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }); };
// The course record's SJT rule, else a specific rule published with this course's UCAT figures.
export const sjtRule = (s: MedSchool, c: MedCourse) => c.sjt || MED_THRESHOLDS.find((t) => t.inst === s.name && t.code === c.code && t.sjt && !/^see /i.test(t.sjt))?.sjt || "";
const school = (slug: string) => MED_SCHOOLS.find((s) => s.slug === slug)!;
export const thresholds = (s: MedSchool, code?: string) => MED_THRESHOLDS.filter((t) => t.inst === s.name && (!code || t.code === code));
export const ld = (items: [string, string][]) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });

const MED_CTAS: [string, string][] = [["Plan My Medicine Application", "/medicine-chances"], ["All Medical Schools", "/medical-schools"]];
const MED_BAND = { t: "Aiming for Medicine?", d: "UEP Plans Work Experience, the UCAT & Interview Practice With an Advisor.", prog: "uep" };
export function Frame({ kicker, title, sub, lead, glance, children, crumbs, ctas = MED_CTAS, band = MED_BAND }: { kicker: string; title: string; sub: string; lead: string; glance: [string, string][]; children: React.ReactNode; crumbs: [string, string][]; ctas?: [string, string][]; band?: { t: string; d: string; prog: string } }) {
  return (
    <div style={{ fontFamily: "Figtree,system-ui,sans-serif", color: "#4a4470", background: "#fff", width: "100%" }}>
      <header id="top" style={{"background": "#1e174d"}}> <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "paddingTop": "16px", "paddingBottom": "16px"}}> <a href="/" style={{"display": "flex", "alignItems": "center", "gap": "10px"}}><svg width="36" height="36" viewBox="0 0 300 300" role="img" aria-label="Lurnable" style={{"borderRadius": "9px", "flex": "none"}}><rect width="300" height="300" fill="#2b2366" /><g fill="#fe0000"><path d="M111 23.5H179.5L127.5 223H58Z" /><path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" /></g></svg><span style={{"font": "800 21px Figtree,sans-serif", "color": "#fff"}}>Lurnable</span></a> <nav aria-label="Main" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "24px", "fontSize": "15px", "fontWeight": "600"}}> <a href="/career-assessments" style={{"color": "#fff"}}>Career Assessments</a> <a href="/advisory" style={{"color": "#fff"}}>Advisory Programmes</a> <a href="/success-stories" style={{"color": "#fff"}}>{"Impact & Outcomes"}</a> <a href="/games" style={{"color": "#fff"}}>Free Tools</a> <a href="/auth" style={{"color": "#c9c3ec"}}>Sign In</a> <a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" style={{"background": "#c8f560", "color": "#1e174d", "padding": "10px 16px", "borderRadius": "10px", "fontWeight": "800"}} target="_blank" rel="noopener noreferrer">Book a Free Consultation</a> </nav> </div>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px", paddingTop: "30px", paddingBottom: "44px" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: "14px", fontWeight: 700 }}>{crumbs.map(([n, h], i) => (<span key={h}>{i > 0 && <span style={{ color: "#6b6690", margin: "0 8px" }}>/</span>}{i < crumbs.length - 1 ? <a href={h} style={{ color: "#c9c3ec" }}>{n}</a> : <span style={{ color: "#c8f560" }}>{n}</span>}</span>))}</nav>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#c8f560", fontSize: "14px", fontWeight: 700, border: "1px solid #3a3270", borderRadius: "99px", padding: "6px 12px", marginTop: "16px" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c8f560" }} />{kicker}</div>
            <h1 style={{ color: "#fff", fontSize: "50px", lineHeight: 1.06, fontWeight: 800, marginTop: "14px" }}>{title}<span style={{ display: "block", color: "#c8f560", fontSize: "0.55em", marginTop: "8px" }}>{sub}</span></h1>
            <p style={{ color: "#c9c3ec", fontSize: "18px", margin: "14px 0 0", maxWidth: "560px" }}>{lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}>{ctas.map(([t, h], i) => <a key={h} href={h} style={{ background: i === 0 ? "#c8f560" : "#fff", color: H, padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }}>{t}</a>)}</div>
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 0, background: "#fff", borderRadius: "20px", padding: "22px" }}>
            <div style={{ fontSize: "13px", fontWeight: 800, color: "#4f46e5" }}>At a Glance</div>
            {glance.map(([k, val], i) => (<div key={k} style={{ ...row, alignItems: "flex-start", borderBottom: i < glance.length - 1 ? row.borderBottom : 0 }}><span>{k}</span><b style={{ color: H, textAlign: "right", maxWidth: "62%" }}>{val}</b></div>))}
          </div>
        </div>
      </header>
      <main>
        {children}
        <section className="wrap" style={{ paddingTop: "44px", paddingBottom: "52px" }}>
          <div style={{ background: "#f3d68a", borderRadius: "24px", padding: "28px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
            <div style={{ flex: "1 1 340px", minWidth: 0 }}><h2 style={{ fontSize: "30px" }}>{band.t}</h2><p style={{ fontSize: "15px", margin: "6px 0 0", color: H }}>{band.d}</p></div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}><a href={"https://lurnable.ai/ask?source=lurnable.app&programme=" + band.prog} target="_blank" rel="noopener noreferrer" style={{ background: H, color: "#fff", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }}>Book a Free Consultation</a><a href="/atri-ai" style={{ background: "#fff", color: H, padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }}>Ask Atri</a></div>
          </div>
          <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "22px", "marginTop": "26px"}}> <span style={{"fontSize": "13px", "fontWeight": "800", "color": "#4a4470"}}>Supported By</span> <img src="/img/1eac24329f974530db79ddb694ae4d7f.png" alt="Innovate UK" style={{"height": "30px"}} /><img src="/img/632a1677a6bae8cfc602fc50f9b470b8.png" alt="UCL EDUCATE" style={{"height": "26px"}} /><img src="/img/a52e793985073cf1984d2efa9442ceb3.png" alt="SETsquared Partnership" style={{"height": "30px"}} /><img src="/img/e2972b28730707411e33542efa1cb8ed.png" alt="NatWest Accelerator" style={{"height": "30px"}} /><img src="/img/0cd53891dab88bd9d89ade0d1c3e295b.png" alt="EDUCATE Ventures Research" style={{"height": "26px"}} /> </div> 
        </section>
      </main>
      <footer style={{"background": "#1e174d", "color": "#c9c3ec"}}> <div className="wrap" style={{"paddingTop": "40px", "paddingBottom": "22px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(160px,1fr))", "gap": "24px", "fontSize": "14px"}}> <div><div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}><svg width="32" height="32" viewBox="0 0 300 300" role="img" aria-label="Lurnable" style={{"borderRadius": "8px", "flex": "none"}}><rect width="300" height="300" fill="#2b2366" /><g fill="#fe0000"><path d="M111 23.5H179.5L127.5 223H58Z" /><path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" /></g></svg><span style={{"font": "800 19px Figtree,sans-serif", "color": "#fff"}}>Lurnable</span></div><p style={{"margin": "10px 0 0"}}>{"Decision Intelligence for Education & Careers"}</p></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Career Assessments</div><a href="/career-assessments" style={{"color": "#fff"}}>Lurnable Atlas</a><a href="/career-assessments#price" style={{"color": "#fff"}}>Compare Prices</a><AtlasWhen when="soon"><a href="/career-assessments#waitlist" style={{"color": "#fff"}}>Join the Waitlist</a></AtlasWhen><AtlasWhen when="sale"><a href="/career-assessments#price" style={{"color": "#fff"}}>Buy Atlas</a></AtlasWhen><AtlasWhen when="bought"><a href="/career-assessments#price" style={{"color": "#fff"}}>Buy Atlas</a></AtlasWhen></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Advisory Programmes</div><a href="/polymaths" style={{"color": "#fff"}}>Polymaths</a><a href="/ucp" style={{"color": "#fff"}}>UCP</a><a href="/uep" style={{"color": "#fff"}}>UEP</a><a href="/success-stories" style={{"color": "#fff"}}>{"Impact & Outcomes"}</a><a href="/for-charities" style={{"color": "#fff"}}>Lurnable for Good</a></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Free Tools</div><a href="/games" style={{"color": "#fff"}}>{"Careers & Subjects"}</a><a href="/games" style={{"color": "#fff"}}>Universities</a><a href="/oxford-college-selector" style={{"color": "#fff"}}>{"Oxford & Cambridge"}</a><a href="/medicine-chances" style={{"color": "#fff"}}>Medicine</a><a href="/games" style={{"color": "#fff"}}>{"Data & Guides"}</a></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Lurnable</div><a href="https://www.lurnable.com/about" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">About</a><a href="/atri" style={{"color": "#fff"}}>Meet Atri</a><a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Contact</a><a href="https://clued.media" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Clued</a><a href="https://linkuble.com" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Linkuble</a><a href="https://skilluble.com" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Skilluble</a><a href="https://lurnable.com" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">lurnable.com</a><a href="https://lurnable.ai" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">lurnable.ai</a></div> </div> <div className="wrap" style={{"borderTop": "1px solid #3a3270", "paddingTop": "16px", "paddingBottom": "22px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "fontSize": "13px"}}><span>© 2026 Lurnable Ltd · UKPRN 10089493</span><span style={{"display": "flex", "gap": "18px"}}><a href="/privacy-policy" style={{"color": "#c9c3ec"}}>Privacy</a><a href="/terms-of-service" style={{"color": "#c9c3ec"}}>Terms</a><a href="/cookie-policy" style={{"color": "#c9c3ec"}}>Cookies</a></span></div> </footer> <a href="#top" aria-label="Back to Top" style={{"position": "fixed", "right": "24px", "bottom": "24px", "width": "50px", "height": "50px", "borderRadius": "50%", "background": "#c8f560", "display": "flex", "alignItems": "center", "justifyContent": "center", "boxShadow": "0 8px 20px rgba(30,23,77,.25)", "zIndex": "50"}}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="#1e174d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a> 
    </div>
  );
}

export function Thresholds({ list }: { list: ReturnType<typeof thresholds> }) {
  if (!list.length) return null;
  return (
    <section className="wrap" style={{ paddingTop: "40px" }}>
      <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>UCAT Scores</div>
      <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Published UCAT Figures</h2>
      <p style={{ fontSize: "15px", margin: "8px 0 0", maxWidth: "720px" }}>{"Past Thresholds Are Not Next Year's Cut-Off. Use Them as a Guide Only."}</p>
      <div style={{ overflowX: "auto", marginTop: "14px", border: "1.5px solid #eeecf6", borderRadius: "18px" }}>
        <table style={{ width: "100%", minWidth: "620px", fontSize: "15px", borderCollapse: "separate", borderSpacing: 0 }}>
          <thead><tr>{["Course", "Entry Year", "Score", "What It Is", "Who It Applies To"].map((t) => <th key={t} scope="col" style={{ textAlign: "left", padding: "11px 12px", background: "#f7f6fc", color: H, fontSize: "14px" }}>{t}</th>)}</tr></thead>
          <tbody>{list.map((t, i) => (<tr key={i}><td style={{ padding: "11px 12px", borderBottom: "1px solid #eeecf6", color: H, fontWeight: 700 }}>{t.code}</td><td style={{ padding: "11px 12px", borderBottom: "1px solid #eeecf6" }}>{t.year}</td><td style={{ padding: "11px 12px", borderBottom: "1px solid #eeecf6", color: H, fontWeight: 800 }}><a href={t.url} target="_blank" rel="noopener noreferrer" style={{ color: H }}>{t.score.toLocaleString("en-GB")}</a><span style={{ fontWeight: 600, color: "#6b6690" }}>{" / " + t.scale.toLocaleString("en-GB")}</span></td><td style={{ padding: "11px 12px", borderBottom: "1px solid #eeecf6" }}>{clean(t.type)}</td><td style={{ padding: "11px 12px", borderBottom: "1px solid #eeecf6" }}>{clean(t.group)}</td></tr>))}</tbody>
        </table>
      </div>
      <p style={{ fontSize: "13px", margin: "10px 0 0" }}>{"Today's UCAT Is Scored Out of 2,700; Older Figures Used a 3,600 Scale & Can't Be Compared Directly. Tap a Score to See Its Source."}</p>
    </section>
  );
}

export function CheckFirst({ c }: { c?: MedCourse }) {
  return (
    <section className="wrap" style={{ paddingTop: "40px" }}>
      <div style={{ background: "#fef6e1", borderRadius: "22px", padding: "24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0 }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#8a5a00" }}>Before You Apply</div><h2 style={{ fontSize: "26px", marginTop: "6px" }}>Check Grades & Fees at the Source</h2><p style={{ fontSize: "15px", margin: "6px 0 0", color: H }}>{"Entry Grades & Fees Change Each Year & Depend on Your Qualifications, So We Link to the Official Course Page."}</p></div>
        {c && <a href={c.msc} target="_blank" rel="noopener noreferrer" style={{ background: H, color: "#fff", padding: "14px 20px", borderRadius: "12px", fontWeight: 800 }}>See the Official Course Page</a>}
      </div>
    </section>
  );
}

export function schoolPage(slug: string) {
  const s = school(slug);
  const ucat = s.courses.some((c) => /UCAT/.test(c.tests));
  const metadata: Metadata = withSeo({
    title: { absolute: "Medicine at " + s.name + ": 2027 Courses, UCAT & Interviews · Lurnable" },
    description: s.name + " medicine for 2027 entry: " + s.courses.length + " course" + (s.courses.length > 1 ? "s" : "") + " in " + s.city + ", with admissions tests, interview style and published UCAT figures. Free guide.",
    alternates: { canonical: "https://lurnable.app/medical-schools/" + s.slug },
  });
  function Page() {
    return (
      <>
        <Frame crumbs={[["Medical Schools", "/medical-schools"], [s.name, ""]]} kicker="Medical School · 2027 Entry" title={"Medicine at " + s.name} sub={s.city + ", " + s.nation}
          lead={s.courses.length > 1 ? s.courses.length + " Medicine Courses for 2027 Entry, With the Test & Interview Style for Each." : "One Medicine Course for 2027 Entry, With Its Test & Interview Style."}
          glance={[["City", s.city], ["Nation", s.nation], ["Courses, 2027 Entry", String(s.courses.length)], ["Uses the UCAT", ucat ? "Yes" : "No"]]}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Courses</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Medicine Courses for 2027</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px", marginTop: "16px" }}>
              {s.courses.map((c, i) => (
                <a key={c.slug} href={"/medical-schools/" + s.slug + "/" + c.slug} style={{ background: TINT[i % TINT.length], borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span style={{ font: "800 19px 'Bricolage Grotesque',sans-serif", color: H }}>{c.title + (c.code ? " (" + c.code + ")" : "")}</span>
                  <span style={{ fontSize: "15px", color: H }}>{ctype(c.type) + " · " + yrs(c.years)}</span>
                  <span style={{ fontSize: "14px" }}>{"Test: " + tests(c) + " · Interview: " + interview(c)}</span>
                  <span style={{ fontSize: "15px", fontWeight: 800, color: "#4f46e5", marginTop: "4px" }}>{"See the Course →"}</span>
                </a>
              ))}
            </div>
          </section>
          <Thresholds list={thresholds(s)} />
          <CheckFirst c={s.courses[0]} />
          <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Sources: Medical Schools Council Course List for Autumn 2027 Entry & Each University's Published UCAT Figures. Checked " + day(s.courses[0]?.checked || "") + "."}</p></section>
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Medical Schools", "https://lurnable.app/medical-schools"], [s.name, "https://lurnable.app/medical-schools/" + s.slug]])) }} />
      </>
    );
  }
  return { metadata, Page };
}

export function coursePage(slug: string, course: string) {
  const s = school(slug);
  const c = s.courses.find((x) => x.slug === course)!;
  const label = c.title + (c.code ? " (" + c.code + ")" : "");
  const metadata: Metadata = withSeo({
    title: { absolute: s.name + " " + label + ": 2027 Entry Guide · Lurnable" },
    description: s.name + " " + label + ", 2027 entry: " + c.years + "-year " + c.type.toLowerCase() + " course in " + s.city + ". Admissions test: " + tests(c) + ". Interview: " + interview(c) + ".",
    alternates: { canonical: "https://lurnable.app/medical-schools/" + s.slug + "/" + c.slug },
  });
  const others = s.courses.filter((x) => x.slug !== c.slug);
  function Page() {
    return (
      <>
        <Frame crumbs={[["Medical Schools", "/medical-schools"], [s.name, "/medical-schools/" + s.slug], [label, ""]]} kicker={"Medicine Course · Starts " + c.start} title={label} sub={s.name}
          lead={ctype(c.type) + " Medicine in " + s.city + ": How the Test & Interview Work for 2027 Entry."}
          glance={[["Course Type", ctype(c.type)], ["Length", yrs(c.years)], ["Admissions Test", tests(c)], ["Interview", interview(c)]]}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
              <div style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>How the Test Is Used</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{c.use ? clean(c.use) : "Not Stated. Check the Official Course Page."}</p></div>
              <div style={{ background: "#effcd2", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#3d5a00" }}>Situational Judgement (SJT)</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{sjtRule(s, c) ? clean(sjtRule(s, c)) : "No Specific Band Rule Published."}</p></div>
              <div style={{ background: "#fdeee8", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#b42318" }}>Interview Style</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{interview(c)}</p><a href="/medicine-chances" style={{ display: "inline-block", marginTop: "10px", fontWeight: 800, color: "#4f46e5" }}>{"Plan My Application →"}</a></div>
            </div>
            {!verified(c) && <p style={{ margin: "14px 0 0", background: "#fef6e1", borderRadius: "12px", padding: "12px 14px", fontSize: "14px", fontWeight: 700, color: H }}>{"Some Details for This Course Are Being Rechecked. Confirm With the University Before You Apply."}</p>}
          </section>
          <Thresholds list={thresholds(s, c.code)} />
          <CheckFirst c={c} />
          {others.length > 0 && (
            <section className="wrap" style={{ paddingTop: "40px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 800 }}>{"Other Courses at " + s.name}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "12px", marginTop: "14px" }}>
                {others.map((x, i) => (<a key={x.slug} href={"/medical-schools/" + s.slug + "/" + x.slug} style={{ background: TINT[i % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{x.title + (x.code ? " (" + x.code + ")" : "")}</span><span style={{ fontSize: "14px" }}>{ctype(x.type) + " · " + yrs(x.years)}</span></a>))}
              </div>
            </section>
          )}
          <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Source: "}<a href={c.msc} target="_blank" rel="noopener noreferrer" style={{ color: "#4f46e5", fontWeight: 700 }}>Medical Schools Council Course Page</a>{". Checked " + day(c.checked) + "."}</p></section>
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Medical Schools", "https://lurnable.app/medical-schools"], [s.name, "https://lurnable.app/medical-schools/" + s.slug], [label, "https://lurnable.app/medical-schools/" + s.slug + "/" + c.slug]])) }} />
      </>
    );
  }
  return { metadata, Page };
}
