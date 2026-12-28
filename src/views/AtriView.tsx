// Meet Atri (28 Dec 2026): replaces the old app's /atri-ai page at the same address.
// Every "Ask Atri" link opens the chat (src/components/AtriChat.tsx). Say only what this site's Atri does.
import { AtlasWhen } from "@/components/AtlasSale";

export default function AtriView() {
  return (
    <div style={{ fontFamily: "Figtree,system-ui,sans-serif", color: "#4a4470", background: "#fff", width: "100%" }}>
      <header id="top" style={{"background": "#1e174d"}}> <div className="wrap" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "paddingTop": "16px", "paddingBottom": "16px"}}> <a href="/" style={{"display": "flex", "alignItems": "center", "gap": "10px"}}><svg width="36" height="36" viewBox="0 0 300 300" role="img" aria-label="Lurnable" style={{"borderRadius": "9px", "flex": "none"}}><rect width="300" height="300" fill="#2b2366" /><g fill="#fe0000"><path d="M111 23.5H179.5L127.5 223H58Z" /><path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" /></g></svg><span style={{"font": "800 21px Figtree,sans-serif", "color": "#fff"}}>Lurnable</span></a> <nav aria-label="Main" style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "24px", "fontSize": "15px", "fontWeight": "600"}}> <a href="/career-assessments" style={{"color": "#fff"}}>Career Assessments</a> <a href="/advisory" style={{"color": "#fff"}}>Advisory Programmes</a> <a href="/success-stories" style={{"color": "#fff"}}>{"Impact & Outcomes"}</a> <a href="/games" style={{"color": "#fff"}}>Free Tools</a> <a href="/auth" style={{"color": "#c9c3ec"}}>Sign In</a> <a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" style={{"background": "#c8f560", "color": "#1e174d", "padding": "10px 16px", "borderRadius": "10px", "fontWeight": "800"}} target="_blank" rel="noopener noreferrer">Book a Free Consultation</a> </nav> </div>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px", paddingTop: "36px", paddingBottom: "44px" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#c8f560", fontSize: "14px", fontWeight: 700, border: "1px solid #3a3270", borderRadius: "99px", padding: "6px 12px" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c8f560" }} />Meet Atri</div>
            <h1 style={{ color: "#fff", fontSize: "54px", lineHeight: 1.05, fontWeight: 800, marginTop: "16px" }}>Big Decision Ahead? <span style={{ color: "#c8f560" }}>Start With Atri</span></h1>
            <p style={{ color: "#c9c3ec", fontSize: "18px", margin: "14px 0 0", maxWidth: "560px" }}>{"Atri Is Lurnable's AI Coach. Ask a Question, Get a Clear Answer & Find Your Next Step."}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}><a href="/atri-ai" style={{ background: "#c8f560", color: "#1e174d", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }} >Ask Atri</a><a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" style={{ background: "#fff", color: "#1e174d", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }} target="_blank" rel="noopener noreferrer">Talk to Our Team</a></div>
          </div>
          <div style={{ flex: "1 1 300px", minWidth: 0, display: "flex", justifyContent: "center" }}>
            <img src="/brand/atri.webp" alt="Atri, Lurnable's AI coach" width={456} height={565} style={{ width: "clamp(130px, 34vw, 240px)", height: "auto" }} />
          </div>
        </div>
      </header>

      <main>
        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Ask About</div>
          <h2 style={{ fontSize: "36px", fontWeight: 800, marginTop: "6px" }}>Three Good Places to Start</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px", marginTop: "18px" }}>
          <div style={{ background: "#eef0ff", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <h3 style={{ fontSize: "22px" }}>{"Career Assessments"}</h3>
            <p style={{ fontSize: "15px", margin: 0, color: "#1e174d" }}>{"See What Fits You & Why."}</p>
            <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "15px", color: "#1e174d", display: "flex", flexDirection: "column", gap: "6px" }}><li>{"What Is Lurnable Atlas?"}</li><li>{"Atlas or Full Atlas?"}</li></ul>
            <a href="/career-assessments" style={{ marginTop: "auto", fontWeight: 800, color: "#1e174d", textDecoration: "underline" }}>{"See Career Assessments"}</a>
          </div>
          <div style={{ background: "#effcd2", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <h3 style={{ fontSize: "22px" }}>{"Advisory Programmes"}</h3>
            <p style={{ fontSize: "15px", margin: 0, color: "#1e174d" }}>{"Find the Right Programme for Your Stage."}</p>
            <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "15px", color: "#1e174d", display: "flex", flexDirection: "column", gap: "6px" }}><li>{"Which Programme Fits My Child?"}</li><li>{"What Happens in UCP?"}</li></ul>
            <a href="/advisory" style={{ marginTop: "auto", fontWeight: 800, color: "#1e174d", textDecoration: "underline" }}>{"Compare Programmes"}</a>
          </div>
          <div style={{ background: "#fdeceb", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <h3 style={{ fontSize: "22px" }}>{"Free Tools"}</h3>
            <p style={{ fontSize: "15px", margin: 0, color: "#1e174d" }}>{"Get to the Right Tool, Faster."}</p>
            <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "15px", color: "#1e174d", display: "flex", flexDirection: "column", gap: "6px" }}><li>{"Which Tools Should We Start With?"}</li><li>{"How Do I Compare Universities?"}</li></ul>
            <a href="/games" style={{ marginTop: "auto", fontWeight: 800, color: "#1e174d", textDecoration: "underline" }}>{"See Free Tools"}</a>
          </div>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "16px" }}>
            <div style={{ background: "#fef6e1", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 800 }}>What Atri Does</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}><li style={{ display: "flex", gap: "10px", fontSize: "15px", color: "#1e174d" }}><span aria-hidden="true" style={{ color: "#8a5a00", fontWeight: 800 }}>✓</span>{"Answers Your Questions, Any Time"}</li><li style={{ display: "flex", gap: "10px", fontSize: "15px", color: "#1e174d" }}><span aria-hidden="true" style={{ color: "#8a5a00", fontWeight: 800 }}>✓</span>{"Points You to the Right Tool or Programme"}</li><li style={{ display: "flex", gap: "10px", fontSize: "15px", color: "#1e174d" }}><span aria-hidden="true" style={{ color: "#8a5a00", fontWeight: 800 }}>✓</span>{"Knows Your Shortlist & Atlas Once You Sign In"}</li></ul>
              <a href="/auth" style={{ marginTop: "auto", fontWeight: 800, textDecoration: "underline" }}>Sign In Free</a>
            </div>
            <div style={{ background: "#eef0ff", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ fontSize: "28px", fontWeight: 800 }}>What Our Advisors Do</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}><li style={{ display: "flex", gap: "10px", fontSize: "15px", color: "#1e174d" }}><span aria-hidden="true" style={{ color: "#4f46e5", fontWeight: 800 }}>✓</span>{"Get to Know You, Over Time"}</li><li style={{ display: "flex", gap: "10px", fontSize: "15px", color: "#1e174d" }}><span aria-hidden="true" style={{ color: "#4f46e5", fontWeight: 800 }}>✓</span>{"Help You Weigh Up the Options"}</li><li style={{ display: "flex", gap: "10px", fontSize: "15px", color: "#1e174d" }}><span aria-hidden="true" style={{ color: "#4f46e5", fontWeight: 800 }}>✓</span>{"Work With You & Your Parents on the Plan"}</li></ul>
              <a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" target="_blank" rel="noopener noreferrer" style={{ marginTop: "auto", fontWeight: 800, textDecoration: "underline" }}>Book a Free Consultation</a>
            </div>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "40px" }}>
          <h2 style={{ fontSize: "32px", fontWeight: 800 }}>Good to Know</h2>
          <div style={{ border: "1.5px solid #eeecf6", borderRadius: "22px", padding: "10px 24px 22px", marginTop: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <details style={{ borderTop: "1px solid #eeecf6", paddingTop: "12px" }} open><summary style={{ fontWeight: 800, color: "#1e174d" }}>{"Is Atri a Real Person?"}</summary><p style={{ fontSize: "15px", margin: "6px 0 0" }}>{"No. Atri Is an AI Coach. If You'd Rather Talk to a Person, Book a Free Consultation or Message Us on WhatsApp."}</p></details>
            <details style={{ borderTop: "1px solid #eeecf6", paddingTop: "12px" }}><summary style={{ fontWeight: 800, color: "#1e174d" }}>{"Is It Free?"}</summary><p style={{ fontSize: "15px", margin: "6px 0 0" }}>{"Yes. There's a Daily Limit on Questions."}</p></details>
            <details style={{ borderTop: "1px solid #eeecf6", paddingTop: "12px" }}><summary style={{ fontWeight: 800, color: "#1e174d" }}>{"Will Atri Choose My Career for Me?"}</summary><p style={{ fontSize: "15px", margin: "6px 0 0" }}>{"No. The Decision Is Always Yours. Atri Helps You Ask Better Questions."}</p></details>
            <details style={{ borderTop: "1px solid #eeecf6", paddingTop: "12px" }}><summary style={{ fontWeight: 800, color: "#1e174d" }}>{"Can Atri Get Things Wrong?"}</summary><p style={{ fontSize: "15px", margin: "6px 0 0" }}>{"Yes, Like Any AI. Check Fees, Deadlines & Entry Requirements With the University Before You Decide."}</p></details>
            <a href="https://www.lurnable.com/how-we-use-ai" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 800, color: "#4f46e5" }}>How We Use AI</a>
          </div>
        </section>

        <section className="wrap" style={{ paddingTop: "44px", paddingBottom: "52px" }}>
          <div style={{ background: "#f3d68a", borderRadius: "24px", padding: "28px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px" }}>
            <div style={{ flex: "1 1 340px", minWidth: 0 }}><h2 style={{ fontSize: "30px" }}>What Are You Deciding?</h2><p style={{ fontSize: "15px", margin: "6px 0 0", color: "#1e174d" }}>Ask Atri Now, or Talk It Through With Us.</p></div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}><a href="/atri-ai" style={{ background: "#1e174d", color: "#fff", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }} >Ask Atri</a><a href="https://wa.me/447830850845" style={{ background: "#fff", color: "#1e174d", padding: "15px 22px", borderRadius: "12px", fontWeight: 800 }} target="_blank" rel="noopener noreferrer">WhatsApp Us</a></div>
          </div>
          <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "22px", "marginTop": "26px"}}> <span style={{"fontSize": "13px", "fontWeight": "800", "color": "#4a4470"}}>Supported By</span> <img src="/img/1eac24329f974530db79ddb694ae4d7f.png" alt="Innovate UK" style={{"height": "30px"}} /><img src="/img/632a1677a6bae8cfc602fc50f9b470b8.png" alt="UCL EDUCATE" style={{"height": "26px"}} /><img src="/img/a52e793985073cf1984d2efa9442ceb3.png" alt="SETsquared Partnership" style={{"height": "30px"}} /><img src="/img/e2972b28730707411e33542efa1cb8ed.png" alt="NatWest Accelerator" style={{"height": "30px"}} /><img src="/img/0cd53891dab88bd9d89ade0d1c3e295b.png" alt="EDUCATE Ventures Research" style={{"height": "26px"}} /> </div> 
        </section>
      </main>
      <footer style={{"background": "#1e174d", "color": "#c9c3ec"}}> <div className="wrap" style={{"paddingTop": "40px", "paddingBottom": "22px", "display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(160px,1fr))", "gap": "24px", "fontSize": "14px"}}> <div><div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}><svg width="32" height="32" viewBox="0 0 300 300" role="img" aria-label="Lurnable" style={{"borderRadius": "8px", "flex": "none"}}><rect width="300" height="300" fill="#2b2366" /><g fill="#fe0000"><path d="M111 23.5H179.5L127.5 223H58Z" /><path d="M171.5 153H241.5L224.5 219C219.5 238 208 254 192 264C177 272 160 275 142.5 276L140 251.2C155 249 166 243 173 235C176.5 231 178.8 227 179.5 223.4H152.5Z" /></g></svg><span style={{"font": "800 19px Figtree,sans-serif", "color": "#fff"}}>Lurnable</span></div><p style={{"margin": "10px 0 0"}}>{"Decision Intelligence for Education & Careers"}</p></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Career Assessments</div><a href="/career-assessments" style={{"color": "#fff"}}>Lurnable Atlas</a><a href="/career-assessments#price" style={{"color": "#fff"}}>Compare Prices</a><AtlasWhen when="soon"><a href="/career-assessments#waitlist" style={{"color": "#fff"}}>Join the Waitlist</a></AtlasWhen><AtlasWhen when="sale"><a href="/career-assessments#price" style={{"color": "#fff"}}>Buy Atlas</a></AtlasWhen><AtlasWhen when="bought"><a href="/career-assessments#price" style={{"color": "#fff"}}>Buy Atlas</a></AtlasWhen></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Advisory Programmes</div><a href="/polymaths" style={{"color": "#fff"}}>Polymaths</a><a href="/ucp" style={{"color": "#fff"}}>UCP</a><a href="/uep" style={{"color": "#fff"}}>UEP</a><a href="/success-stories" style={{"color": "#fff"}}>{"Impact & Outcomes"}</a><a href="/for-charities" style={{"color": "#fff"}}>Lurnable for Good</a></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Free Tools</div><a href="/games" style={{"color": "#fff"}}>{"Careers & Subjects"}</a><a href="/games" style={{"color": "#fff"}}>Universities</a><a href="/oxford-college-selector" style={{"color": "#fff"}}>{"Oxford & Cambridge"}</a><a href="/medicine-chances" style={{"color": "#fff"}}>Medicine</a><a href="/games" style={{"color": "#fff"}}>{"Data & Guides"}</a></div> <div style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}><div style={{"color": "#c8f560", "fontWeight": "800"}}>Lurnable</div><a href="https://www.lurnable.com/about" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">About</a><a href="/atri" style={{"color": "#fff"}}>Meet Atri</a><a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Contact</a><a href="https://clued.media" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Clued</a><a href="https://linkuble.com" style={{"color": "#fff"}} target="_blank" rel="noopener noreferrer">Linkuble</a></div> </div> <div className="wrap" style={{"borderTop": "1px solid #3a3270", "paddingTop": "16px", "paddingBottom": "22px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "fontSize": "13px"}}><span>© 2026 Lurnable Ltd · UKPRN 10089493</span><span style={{"display": "flex", "gap": "18px"}}><a href="/privacy-policy" style={{"color": "#c9c3ec"}}>Privacy</a><a href="/terms-of-service" style={{"color": "#c9c3ec"}}>Terms</a><a href="/cookie-policy" style={{"color": "#c9c3ec"}}>Cookies</a></span></div> </footer> <a href="#top" aria-label="Back to Top" style={{"position": "fixed", "right": "24px", "bottom": "24px", "width": "50px", "height": "50px", "borderRadius": "50%", "background": "#c8f560", "display": "flex", "alignItems": "center", "justifyContent": "center", "boxShadow": "0 8px 20px rgba(30,23,77,.25)", "zIndex": "50"}}><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="#1e174d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a> 
    </div>
  );
}
