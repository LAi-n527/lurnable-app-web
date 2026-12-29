// College profile (28 Dec 2026): replaces the old app's /colleges/oxford/[id] and /colleges/cambridge/[id] pages.
// Data: src/lib/colleges.ts (approved hub & selector data). No alumni names, no scores without a source.
import { AtlasWhen } from "@/components/AtlasSale";
import { COLLEGES, COLLEGES_CHECKED, type College } from "@/lib/colleges";

const SMALL = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "with"]);
export function tc(s: string) {
  const words = s.split(" ");
  return words.map((w, i) => {
    if (!w) return w;
    if (w === "and") return "&";
    const afterStop = i > 0 && /[.!?:;]$/.test(words[i - 1]);
    if (i > 0 && !afterStop && SMALL.has(w.toLowerCase())) return w.toLowerCase();
    return w[0].toUpperCase() + w.slice(1);
  }).join(" ");
}

const UNI = {
  oxford: { name: "Oxford", teach: "Tutorials", selector: "/oxford-college-selector", calc: "/oxford-calculator", az: "https://www.ox.ac.uk/admissions/undergraduate/colleges/a-z-of-colleges" },
  cambridge: { name: "Cambridge", teach: "Supervisions", selector: "/cambridge-college-selector", calc: "/cambridge-calculator", az: "https://www.undergraduate.study.cam.ac.uk/colleges" },
};

export default function CollegeProfileView({ uni, c }: { uni: "oxford" | "cambridge"; c: College }) {
  const u = UNI[uni];
  const others = COLLEGES[uni].filter((x) => x.id !== c.id);
  const at = others.findIndex((x) => x.n > c.n);
  const more = [...others.slice(Math.max(0, at)), ...others].slice(0, 6);
  const tint = ["#eef0ff", "#effcd2", "#fef6e1", "#fdeee8", "#e6f6f3", "#f3efff"];
  const row = { display: "flex", justifyContent: "space-between", gap: "12px", padding: "11px 0", borderBottom: "1px solid #eeecf6", fontSize: "15px" } as const;
  return (
    <div style={{ fontFamily: "Figtree,system-ui,sans-serif", color: "#4a4470", background: "#fff", width: "100%" }}>
      <header id="top" style={{"background": "#1e174d"}}> <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "paddingTop": "16px", "paddingBottom": "16px"}}> <a href="/" style={{"display": "flex", "alignItems": "center", "gap": "10px"}}><svg width="36" height="36" viewBox="0 0 300 300" role="img" aria-label="Lurnable" style={{"borderRadius": "9px", "flex": "none"}}><rect width="300" height="300" fill="#2b2366" /><g fill="#fe0000"><path d="M111 23.5H179.5L127.5 223H58Z" /><path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" /></g></svg><span style={{"font": "800 21px Figtree,sans-serif", "color": "#fff"}}>Lurnable</span></a> <nav aria-label="Main" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "24px", "fontSize": "15px", "fontWeight": "600"}}> <a href="/career-assessments" style={{"color": "#fff"}}>Career Assessments</a> <a href="/advisory" style={{"color": "#fff"}}>Advisory Programmes</a> <a href="/success-stories" style={{"color": "#fff"}}>{"Impact & Outcomes"}</a> <a href="/games" style={{"color": "#fff"}}>Free Tools</a> <a href="/auth" style={{"color": "#c9c3ec"}}>Sign In</a> <a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" style={{"background": "#c8f560", "color": "#1e174d", "padding": "10px 16px", "borderRadius": "10px", "fontWeight": "800"}} target="_blank" rel="noopener noreferrer">Book a Free Consultation</a> </nav> </div>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px", paddingTop: "30px", paddingBottom: "44px" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: "14px", fontWeight: 700 }}><a href={"/colleges/" + uni} style={{ color: "#c9c3ec" }}>{u.name + " Colleges"}</a><span style={{ color: "#6b6690", margin: "0 8px" }}>/</span><span style={{ color: "#c8f560" }}>{c.n}</span></nav>
            <h1 style={{ color: "#fff", fontSize: "54px", lineHeight: 1.05, fontWeight: 800, marginTop: "16px" }}>{c.n}<span style={{ display: "block", color: "#c8f560", fontSize: "0.55em", marginTop: "8px" }}>{"University of " + u.name}</span></h1>
            <p style={{ color: "#c9c3ec", fontSize: "18px", margin: "14px 0 0", maxWidth: "560px" }}>{"One of " + COLLEGES[uni].length + " " + u.name + " Colleges Profiled by Lurnable: Who It Suits, Where It Is & How Applying Works."}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}><a href={u.selector} style={{ background: "#c8f560", color: "#1e174d", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }}>Is It Right for Me?</a><a href={"/colleges/" + uni} style={{ background: "#fff", color: "#1e174d", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }}>{"All " + u.name + " Colleges"}</a></div>
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 0, background: "#fff", borderRadius: "20px", padding: "22px" }}>
            <div style={{ fontSize: "13px", fontWeight: 800, color: "#4f46e5" }}>At a Glance</div>
            <div style={row}><span>Undergraduates</span><b style={{ color: "#1e174d" }}>{c.ug.toLocaleString("en-GB")}</b></div>
            <div style={{ ...row, alignItems: "flex-start" }}><span>Location</span><b style={{ color: "#1e174d", textAlign: "right", maxWidth: "60%" }}>{tc(c.loc.split(/ [—–-] /)[0])}</b></div>
            <div style={{ ...row, borderBottom: 0, alignItems: "flex-start" }}><span>Accommodation</span><b style={{ color: "#1e174d", textAlign: "right", maxWidth: "60%" }}>{tc(c.acc.replace(/\.$/, ""))}</b></div>
          </div>
        </div>
      </header>

      <main>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px" }}>
            <div style={{ background: "#effcd2", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#3d5a00" }}>Who It Suits</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: "#1e174d" }}>{tc(c.best)}</p></div>
            <div style={{ background: "#fef6e1", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#8a5a00" }}>Worth Knowing</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: "#1e174d" }}>{tc(c.watch)}</p></div>
            <div style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Where It Is</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: "#1e174d" }}>{tc(c.loc)}</p><a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.n + " " + u.name)} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "10px", fontWeight: 800, color: "#4f46e5" }}>{"See It on a Map →"}</a></div>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ border: "1.5px solid #eeecf6", borderRadius: "22px", padding: "26px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Applying</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>{"How Your College Choice Works"}</h2>
            <ul style={{ margin: "12px 0 0", paddingLeft: "18px", fontSize: "15px", color: "#1e174d", display: "flex", flexDirection: "column", gap: "8px" }}>
              <li>{"Your Department Teaches Your Course; Your College Adds " + u.teach + ", Housing & Community"}</li>
              <li>{"Strong Applicants Are Often Placed at Another College, & Open Applications Are Welcome"}</li>
              <li>{"You Can Apply to Oxford or Cambridge, Not Both, in the Same Year"}</li>
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "18px" }}><a href="/oxbridge-guide#tests" style={{ background: "#1e174d", color: "#fff", padding: "13px 18px", borderRadius: "12px", fontWeight: 800 }}>Which Test Do I Need?</a><a href={u.calc} style={{ background: "#fff", color: "#1e174d", border: "1.5px solid #e2dff2", padding: "12px 18px", borderRadius: "12px", fontWeight: 800 }}>{"How Do I Compare for " + u.name + "?"}</a><a href="/oxbridge-college-explorer" style={{ background: "#fff", color: "#1e174d", border: "1.5px solid #e2dff2", padding: "12px 18px", borderRadius: "12px", fontWeight: 800 }}>Offers by Subject</a></div>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>{u.name + " Colleges"}</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Compare a Few More</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "12px", marginTop: "16px" }}>
            {more.map((x, i) => (
              <a key={x.id} href={"/colleges/" + uni + "/" + x.id} style={{ background: tint[i % tint.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: "#1e174d" }}>{x.n}</span><span style={{ fontSize: "14px" }}>{x.ug.toLocaleString("en-GB") + " Undergraduates"}</span></a>
            ))}
          </div>
          <p style={{ fontSize: "13px", margin: "14px 0 0" }}>{"College Facts Checked " + COLLEGES_CHECKED + ". Always Confirm on the "}<a href={u.az} target="_blank" rel="noopener noreferrer" style={{ color: "#4f46e5", fontWeight: 700 }}>{"University of " + u.name + " College Pages"}</a>.</p>
        </section>

        <section className="wrap" style={{ paddingTop: "44px", paddingBottom: "52px" }}>
          <div style={{ background: "#f3d68a", borderRadius: "24px", padding: "28px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
            <div style={{ flex: "1 1 340px", minWidth: 0 }}><h2 style={{ fontSize: "30px" }}>{"Aiming for " + u.name + "?"}</h2><p style={{ fontSize: "15px", margin: "6px 0 0", color: "#1e174d" }}>{"UEP Builds the Reading, Projects & Interview Practice That Make a Strong Application."}</p></div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}><a href="https://lurnable.ai/ask?source=lurnable.app&programme=uep" target="_blank" rel="noopener noreferrer" style={{ background: "#1e174d", color: "#fff", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }}>Book a Free Consultation</a><a href="/atri-ai" style={{ background: "#fff", color: "#1e174d", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }}>Ask Atri</a></div>
          </div>
          <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "22px", "marginTop": "26px"}}> <span style={{"fontSize": "13px", "fontWeight": "800", "color": "#4a4470"}}>Supported By</span> <img src="/img/1eac24329f974530db79ddb694ae4d7f.png" alt="Innovate UK" style={{"height": "30px"}} /><img src="/img/632a1677a6bae8cfc602fc50f9b470b8.png" alt="UCL EDUCATE" style={{"height": "26px"}} /><img src="/img/a52e793985073cf1984d2efa9442ceb3.png" alt="SETsquared Partnership" style={{"height": "30px"}} /><img src="/img/e2972b28730707411e33542efa1cb8ed.png" alt="NatWest Accelerator" style={{"height": "30px"}} /><img src="/img/0cd53891dab88bd9d89ade0d1c3e295b.png" alt="EDUCATE Ventures Research" style={{"height": "26px"}} /> </div> 
        </section>
      </main>
      <footer style={{"background": "#1e174d", "color": "#c9c3ec"}}> <div className="wrap" style={{"paddingTop": "40px", "paddingBottom": "22px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(160px,1fr))", "gap": "24px", "fontSize": "14px"}}> <div><div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}><svg width="32" height="32" viewBox="0 0 300 300" role="img" aria-label="Lurnable" style={{"borderRadius": "8px", "flex": "none"}}><rect width="300" height="300" fill="#2b2366" /><g fill="#fe0000"><path d="M111 23.5H179.5L127.5 223H58Z" /><path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" /></g></svg><span style={{"font": "800 19px Figtree,sans-serif", "color": "#fff"}}>Lurnable</span></div><p style={{"margin": "10px 0 0"}}>{"Decision Intelligence for Education & Careers"}</p></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Career Assessments</div><a href="/career-assessments" style={{"color": "#fff"}}>Lurnable Atlas</a><a href="/career-assessments#price" style={{"color": "#fff"}}>Compare Prices</a><AtlasWhen when="soon"><a href="/career-assessments#waitlist" style={{"color": "#fff"}}>Join the Waitlist</a></AtlasWhen><AtlasWhen when="sale"><a href="/career-assessments#price" style={{"color": "#fff"}}>Buy Atlas</a></AtlasWhen><AtlasWhen when="bought"><a href="/career-assessments#price" style={{"color": "#fff"}}>Buy Atlas</a></AtlasWhen></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Advisory Programmes</div><a href="/polymaths" style={{"color": "#fff"}}>Polymaths</a><a href="/ucp" style={{"color": "#fff"}}>UCP</a><a href="/uep" style={{"color": "#fff"}}>UEP</a><a href="/success-stories" style={{"color": "#fff"}}>{"Impact & Outcomes"}</a><a href="/for-charities" style={{"color": "#fff"}}>Lurnable for Good</a></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Free Tools</div><a href="/games" style={{"color": "#fff"}}>{"Careers & Subjects"}</a><a href="/games" style={{"color": "#fff"}}>Universities</a><a href="/oxford-college-selector" style={{"color": "#fff"}}>{"Oxford & Cambridge"}</a><a href="/medicine-chances" style={{"color": "#fff"}}>Medicine</a><a href="/games" style={{"color": "#fff"}}>{"Data & Guides"}</a></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Lurnable</div><a href="https://www.lurnable.com/about" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">About</a><a href="/atri" style={{"color": "#fff"}}>Meet Atri</a><a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Contact</a><a href="https://clued.media" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Clued</a><a href="https://linkuble.com" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Linkuble</a><a href="https://skilluble.com" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Skilluble</a><a href="https://lurnable.com" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">lurnable.com</a><a href="https://lurnable.ai" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">lurnable.ai</a></div> </div> <div className="wrap" style={{"borderTop": "1px solid #3a3270", "paddingTop": "16px", "paddingBottom": "22px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "fontSize": "13px"}}><span>© 2026 Lurnable Ltd · UKPRN 10089493</span><span style={{"display": "flex", "gap": "18px"}}><a href="/privacy-policy" style={{"color": "#c9c3ec"}}>Privacy</a><a href="/terms-of-service" style={{"color": "#c9c3ec"}}>Terms</a><a href="/cookie-policy" style={{"color": "#c9c3ec"}}>Cookies</a></span></div> </footer> <a href="#top" aria-label="Back to Top" style={{"position": "fixed", "right": "24px", "bottom": "24px", "width": "50px", "height": "50px", "borderRadius": "50%", "background": "#c8f560", "display": "flex", "alignItems": "center", "justifyContent": "center", "boxShadow": "0 8px 20px rgba(30,23,77,.25)", "zIndex": "50"}}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="#1e174d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a> 
    </div>
  );
}
