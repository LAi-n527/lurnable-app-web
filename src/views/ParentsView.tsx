// lurnable.app/parents (2 Jan 2027): the parents' front door, from the marketing deck
// docs/marketing/copy/lurnable-app/parents.md (lurnable-2027 PR 971). Replaces the old app's page at the same address.
import { Frame, H, TINT } from "@/views/MedSchoolPage";

const U = "utm_source=lurnable.app&utm_medium=referral&utm_campaign=app-parents";
const GUIDES = "https://my.lurnable.app/guides";
const SIGN_UP = "/auth";

const Kick = ({ c = "#4f46e5", children }: { c?: string; children: React.ReactNode }) => <div style={{ fontSize: "14px", fontWeight: 800, color: c }}>{children}</div>;
const H2 = ({ children }: { children: React.ReactNode }) => <h2 style={{ fontSize: "34px", fontWeight: 800, marginTop: "6px" }}>{children}</h2>;
const Sub = ({ children }: { children: React.ReactNode }) => <p style={{ fontSize: "16px", margin: "8px 0 0", maxWidth: "720px" }}>{children}</p>;
const grid = (min: number) => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit,minmax(${min}px,1fr))`, gap: "12px", marginTop: "18px" }) as const;
const link = { fontWeight: 800, color: "#4f46e5" } as const;

function Card({ t, d, href, i }: { t: string; d: string; href?: string; i: number }) {
  const body = (<><span style={{ font: "800 19px 'Bricolage Grotesque',sans-serif", color: H }}>{t}</span><span style={{ fontSize: "14px", color: H, opacity: 0.85 }}>{d}{href ? " →" : ""}</span></>);
  const style = { background: TINT[i % TINT.length], borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "6px", minWidth: 0 } as const;
  return href ? <a href={href} style={style}>{body}</a> : <div style={style}>{body}</div>;
}

const DECISIONS: [string, string, string][] = [
  ["GCSE Options", "Start From What Your Child Enjoys & Where It Could Lead", GUIDES + "/choosing-your-gcse-options"],
  ["Stream After 10th", "Science, Commerce or Arts: Match the Stream to the Careers", GUIDES + "/choosing-your-stream-after-10th"],
  ["Course After 12th", "Compare Courses With Their Real Entry Requirements", GUIDES + "/choosing-a-course-after-12th"],
  ["University & Course", "Look at Entry Data Together Before You Shortlist", "/uk-universities"],
  ["Studying Abroad", "Start With Why, Then Choose the Country", GUIDES + "/studying-abroad-4-p-method"],
  ["Career Direction", "Explore What the Work Is Really Like, Side by Side", "/careers"],
];
const STAGE_GUIDES: [string, string, string][] = [
  ["Choosing Your GCSE Options", "What's Compulsory, What You Choose & Why It Matters", GUIDES + "/choosing-your-gcse-options"],
  ["Choosing Your A Levels", "Pick Subjects Your Child Enjoys & Check Where They Lead", GUIDES + "/choosing-your-a-levels"],
  ["Choosing Your Stream After 10th", "Science, Commerce or Arts, & What Each Leads To", GUIDES + "/choosing-your-stream-after-10th"],
  ["Choosing a Course After 12th", "Diplomas, Degrees & the Entrance Exams Behind Them", GUIDES + "/choosing-a-course-after-12th"],
  ["Options After A Levels", "University, Apprenticeships, Technical Courses & More", GUIDES + "/your-options-after-a-levels"],
  ["Applying Through UCAS", "The 2027 Deadlines, Choices & Personal Statement", GUIDES + "/ucas"],
  ["Studying Abroad: The 4-P Method", "Purpose, Post-Study Plans, Place & Preparation", GUIDES + "/studying-abroad-4-p-method"],
  ["Entrance Exam Guides", "Dates, Eligibility & How Each Exam Works", GUIDES + "#entrance-tests"],
];
const SEE: [string, string][] = [
  ["One Shared Shortlist", "The Careers, Courses & Universities You're Both Weighing"],
  ["Ask Your Child First", "Their View Comes Before Yours, So the Choice Stays Theirs"],
  ["Evidence You Can Check", "Every Suggestion Shows What It Rests On"],
  ["Clear Decision Stages", "Exploring → Tentative → Validated → Decided → Revisit"],
];
const PROGRAMMES: [string, string, string][] = [
  ["Polymaths · 12+", "Explore Many Subjects & Industries · £1,500 a Year", "/polymaths"],
  ["UCP · 13+", "Choose Careers, Subjects & Courses With Evidence · £950", "/ucp"],
  ["UEP · 15+", "Build an Application Around What You Care About · £2,000 One Year, or £1,500 a Year Over Two", "/uep"],
];
const PLANS: [string, string, string][] = [
  ["Free Family Account", "Guides, Careers, Tools & a Shared Shortlist", SIGN_UP],
  ["Lurnable Atlas", "The Career Assessments Behind Every Lurnable Decision, for Families on Their Own · See the Price", "/career-assessments#price"],
  ["Advisory Programmes", "A Person Works With Your Child, Week by Week", "/advisory"],
];
export const PARENT_FAQS: [string, string][] = [
  ["How Can I Help My Child Choose Their GCSE Options?", "Start with the subjects they enjoy, then look at a few careers they're curious about to see which subjects keep those routes open. Ask your child to explain their choice before you share yours, and check your school's options booklet for any subjects that must be taken."],
  ["My Child Has No Idea What They Want to Do. Is That a Problem?", "No. It's where most good decisions start. Explore a few careers together, let your child say how each one feels, and keep the next step small."],
  ["Should I Choose My Child's Subjects or Stream for Them?", "You know your child well, and your view matters. The choice lasts longer when it's theirs, so help them weigh the options with evidence and let them make the call."],
  ["Is lurnable.app Free for Parents?", "Yes. The guides, careers library, tools and a family account with a shared shortlist are free. Lurnable Atlas and our advisory programmes are paid, and their prices are shown openly."],
  ["Does It Work for Families in India?", "Yes. There are guides to choosing a stream after 10th and a course after 12th, entrance exam guides, and careers with Indian job titles and pay where published."],
  ["When Is an Advisor Worth It?", "When the decision is big, time is short, or you and your child see it differently. The consultation is free, and any programme's fee is set out in a Proposal & Invoice before anything starts."],
];

export default function ParentsView() {
  return (
    <Frame
      crumbs={[["Lurnable", "/"], ["For Parents", "/parents"]]}
      kicker="For Parents · Free Guides & Tools"
      title="Help Your Child Decide,"
      sub="Without Deciding for Them"
      lead="Subjects, Streams, Courses, Universities & Careers. Find Out What Each Decision Involves, Explore the Real Options Together & Help Your Child Reach a Choice They Can Explain."
      glance={[["Guides & Tools", "Free"], ["Family Account & Shared Shortlist", "Free"], ["First Consultation", "Free"], ["Advisory Programmes", "From £950"]]}
      ctas={[["Read the Guides", GUIDES], ["Create a Free Family Account", SIGN_UP]]}
      band={{ t: "Pick the Decision Your Family Is Facing This Term", d: "Start With a Guide, or Talk It Through With Us, Free.", prog: "advisory" }}
    >
      <section className="wrap" style={{ paddingTop: "40px" }}>
        <Kick>Step by Step</Kick>
        <H2>How to Support Each Decision</H2>
        <Sub>{"Every Big Choice Is Easier in Small Steps. Here's Where a Parent Helps Most at Each One."}</Sub>
        <div style={grid(320)}>{DECISIONS.map(([t, d, h], i) => <Card key={t} t={t} d={d} href={h} i={i} />)}</div>
        <div style={{ marginTop: "16px", border: "1.5px solid #eeecf6", borderRadius: "22px", padding: "24px" }}>
          <h3 style={{ fontSize: "24px" }}>Helping Your Child Choose GCSE Options</h3>
          <ol style={{ margin: "12px 0 0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "15px", color: H }}>
            <li><b>Start With Them, Not the Timetable.</b>{" Ask which subjects they look forward to and why. Interest keeps them going for two years."}</li>
            <li><b>Look One Step Ahead.</b>{" Open a few careers they're curious about and see which subjects keep those routes open. Most routes stay open with a broad mix."}</li>
            <li><b>Let Them Say It First.</b>{" Ask your child to explain their choice before you give yours. If they can explain it, it's theirs."}</li>
          </ol>
          <p style={{ fontSize: "14px", margin: "12px 0 0" }}>{"Every School Sets Its Own Options Rules, So Check Your School's Options Booklet for What Must Be Taken."}</p>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: "44px" }}>
        <Kick c="#3d5a00">Free Guides</Kick>
        <H2>Guides by Stage</H2>
        <Sub>{"Short, Plain Guides for the Decision in Front of Your Family Now."}</Sub>
        <div style={grid(230)}>{STAGE_GUIDES.map(([t, d, h], i) => <Card key={t} t={t} d={d} href={h} i={i + 1} />)}</div>
      </section>

      <section className="wrap" style={{ paddingTop: "44px" }}>
        <div style={{ background: "#f7f6fc", borderRadius: "24px", padding: "28px" }}>
          <Kick>Free Family Account</Kick>
          <H2>{"What You'll See: Your Child Reflects First"}</H2>
          <Sub>{"With a Free Family Account, You & Your Child Keep One Shared Shortlist of Careers, Courses & Universities. Ask Your Child How Each Option Feels Before You Add What You've Noticed. Every Suggestion Shows What It Rests On."}</Sub>
          <div style={grid(220)}>{SEE.map(([t, d], i) => <div key={t} style={{ background: "#fff", borderRadius: "16px", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", minWidth: 0 }}><span style={{ font: "800 18px 'Bricolage Grotesque',sans-serif", color: H }}>{t}</span><span style={{ fontSize: "14px", color: H, opacity: 0.85 }}>{d}</span><span style={{ height: "4px", width: "40px", borderRadius: "9px", background: ["#4f46e5", "#c8f560", "#f3d68a", "#e8473f"][i], marginTop: "auto" }} /></div>)}</div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px", marginTop: "20px" }}>
            <a href={SIGN_UP} style={{ background: H, color: "#fff", padding: "14px 20px", borderRadius: "12px", fontWeight: 800 }}>Create a Free Family Account</a>
            <a href={`https://lurnable.com/decision-intelligence/for-parents?${U}`} target="_blank" rel="noopener noreferrer" style={link}>{"How We Help Families Decide: Decision Intelligence for Parents →"}</a>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: "44px" }}>
        <Kick c="#b42318">Advisory Programmes</Kick>
        <H2>When to Bring In an Advisor</H2>
        <Sub>{"Many Families Decide Well With the Free Guides & Tools. An Advisor Helps When the Choice Is Big, Time Is Short, or You & Your Child See It Differently. We Take No Commissions or Referral Fees From Universities, Ever."}</Sub>
        <div style={grid(260)}>{PROGRAMMES.map(([t, d, h], i) => <Card key={t} t={t} d={d} href={h} i={i} />)}</div>
        <p style={{ fontSize: "14px", margin: "12px 0 0" }}>{"UCP Runs for 12+ Weeks, With One 45-Minute Advisor Session a Week Plus 1–2 Hours of Activities. Fees Are Set Out in a Proposal & Invoice Before Anything Starts."}</p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px", marginTop: "16px" }}>
          <a href="https://lurnable.ai/ask?source=lurnable.app&audience=parent" target="_blank" rel="noopener noreferrer" style={{ background: "#c8f560", color: H, padding: "14px 20px", borderRadius: "12px", fontWeight: 800 }}>Book a Free Consultation</a>
          <a href="/advisory" style={link}>Compare the Programmes →</a>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: "44px" }}>
        <Kick>Ways to Start</Kick>
        <H2>{"Free, Atlas or Advisory: What's the Difference?"}</H2>
        <div style={grid(260)}>{PLANS.map(([t, d, h], i) => <Card key={t} t={t} d={d} href={h} i={i + 3} />)}</div>
        <p style={{ margin: "18px 0 0", fontSize: "15px", color: "#3a3560" }}>{"Want This for Your Child's Whole School or College? Lurnable for Schools & Colleges Is on lurnable.ai. "}<a href={`https://lurnable.ai/?${U}`} target="_blank" rel="noopener noreferrer" style={link}>{"Visit lurnable.ai →"}</a></p>
      </section>

      <section className="wrap" style={{ paddingTop: "44px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "28px" }}>
          <div style={{ flex: "1 1 280px", minWidth: 0 }}><Kick>Questions Parents Ask</Kick><H2>Good to Know</H2></div>
          <div style={{ flex: "2 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            {PARENT_FAQS.map(([q, a], i) => (
              <details key={q} open={i === 0} style={{ border: "1.5px solid #eeecf6", borderRadius: "14px", padding: "16px 18px" }}>
                <summary style={{ fontWeight: 800, color: H, fontSize: "16px" }}>{q}</summary>
                <p style={{ margin: "10px 0 0", fontSize: "15px" }}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Frame>
  );
}
