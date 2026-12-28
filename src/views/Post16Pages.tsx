// England Post-16 hub & pathway pages (28 Dec 2026): replace the old app's /post-16 and /post-16/pathways/<route> pages.
// The old course finder (Replit provider data) is replaced by a link to the Post-GCSE tool. Provider pages
// (/post-16/provider/…) and every other /post-16/* address are not built here and still fall through to the old app.
// Facts checked 28 Dec 2026 against GOV.UK, the DfE Post-16 Pathways implementation plan and the IB.
import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import { Frame, H, TINT, ld } from "@/views/MedSchoolPage";

export const P16_CHECKED = "28 December 2026";
type Path = { slug: string; name: string; kicker: string; lead: string; glance: [string, string][]; what: string; suits: string; leads: string; check: string; link?: [string, string] };

export const PATHS: Path[] = [
  { slug: "a-levels", name: "A Levels", kicker: "Academic Route", lead: "Two Years Studying Three Subjects in Depth, Usually at a School Sixth Form or College.",
    glance: [["Length", "2 Years"], ["Typical Load", "3 Subjects"], ["Assessment", "Mostly Exams at the End"]],
    what: "Subject-Based Qualifications at Level 3, Graded A* to E. Most Students Take Three, Sometimes Four.",
    suits: "Students Who Enjoy a Subject's Ideas, Like Written Exams & Want to Keep University Options Open.",
    leads: "University, Degree Apprenticeships or Work. Many Degrees Ask for Specific A Level Subjects, So Choose With Your Course in Mind.",
    check: "Each Sixth Form Sets Its Own GCSE Entry Grades, Often Higher for the Subjects You Want to Take.", link: ["Plan My A Level Subjects", "/subject-builder"] },
  { slug: "t-levels", name: "T Levels", kicker: "Technical Route", lead: "Two-Year Technical Courses Built With Employers, Including a Long Industry Placement.",
    glance: [["Length", "2 Years"], ["Size", "Equal to 3 A Levels"], ["Placement", "At Least 45 Days"]],
    what: "One Technical Subject Studied in Depth, Such as Digital, Health or Engineering, With an Industry Placement of at Least 45 Days.",
    suits: "Students Who Know the Field They Want & Like Learning by Doing, in College & at Work.",
    leads: "Skilled Work, a Higher Apprenticeship or University. T Levels Carry UCAS Points, but Not Every University Accepts Every T Level.",
    check: "Check That the Universities or Employers You Have in Mind Accept the Specific T Level.", },
  { slug: "apprenticeships", name: "Apprenticeships", kicker: "Work-Based Route", lead: "A Paid Job With Training, Leading to a Recognised Qualification.",
    glance: [["Length", "1 to 4+ Years"], ["Pay", "A Wage From Day One"], ["Levels", "2 (GCSE) to 7 (Master's)"]],
    what: "A Real Job With an Employer, With Part of Your Time Set Aside for Training, Usually With a College or Training Provider.",
    suits: "Students Who Want to Earn, Learn on the Job & Start a Career Straight After School.",
    leads: "A Full-Time Job, a Higher-Level Apprenticeship or a Degree Apprenticeship Later On.",
    check: "Places Open at Different Times of Year. Search & Apply on GOV.UK's Find an Apprenticeship Service.", link: ["Find an Apprenticeship on GOV.UK", "https://www.gov.uk/apply-apprenticeship"] },
  { slug: "ib", name: "IB Diploma", kicker: "Academic Route", lead: "A Broad Two-Year Programme of Six Subjects, Plus an Essay, a Thinking Course & Activities.",
    glance: [["Length", "2 Years"], ["Subjects", "6 (3 Higher, 3 Standard)"], ["Top Score", "45 Points"]],
    what: "Six Subjects Across Languages, Sciences, Maths & Humanities, Plus Theory of Knowledge, the Extended Essay & Creativity, Activity & Service.",
    suits: "All-Rounders Who Want to Keep Many Subjects Going & Can Manage a Heavy, Steady Workload.",
    leads: "University in the UK & Abroad: the Diploma Is Recognised Worldwide.",
    check: "Fewer Schools Offer the IB Than A Levels. Check Which Sixth Forms Near You Run It.", },
  { slug: "technical-vocational", name: "Vocational Courses", kicker: "Applied Route", lead: "Practical Courses Such as BTECs, Now Being Replaced Step by Step by New V Levels.",
    glance: [["Length", "1 to 2 Years"], ["Assessment", "Coursework & Exams"], ["Change Ahead", "V Levels From 2027"]],
    what: "Courses That Teach a Sector, Such as Business, Sport or Health, Through Projects & Assignments as Well as Exams.",
    suits: "Students Who Do Their Best Work Through Steady Coursework & Practical Tasks.",
    leads: "University, Apprenticeships or Work. V Levels, Each the Size of One A Level, Can Be Mixed With A Levels.",
    check: "From September 2027 the First V Levels Start in Digital, Education & Early Years and Finance & Accounting, & Some Older Courses Stop. Ask the College What Will Run in Your Year.", },
  { slug: "entrepreneurship", name: "Starting a Business", kicker: "Enterprise Route", lead: "Building Your Own Venture, Alongside the Learning You Still Need Until 18.",
    glance: [["Rule Until 18", "Keep Learning Part-Time"], ["Pairs With", "Courses or Apprenticeships"], ["Good First Step", "A Small Real Project"]],
    what: "Running Your Own Idea While Studying or Training Part-Time, as the Law Requires Until You Turn 18.",
    suits: "Self-Starters With an Idea They Have Already Tested, & the Discipline to Study Alongside It.",
    leads: "Your Own Business, Business Degrees or Apprenticeships, With Real Experience to Show.",
    check: "Pair the Venture With a Course: Business Studies, a Digital T Level or Part-Time Study All Keep Options Open.", },
  { slug: "gap-year", name: "A Year Out", kicker: "Pause Route", lead: "Taking Time Out at 16, Within the Rule That You Keep Learning Until 18.",
    glance: [["Rule Until 18", "Study or Train Part-Time"], ["Best For", "Clear Plans, Not Drift"], ["Later Option", "A Gap Year at 18"]],
    what: "A Planned Year of Work, Volunteering or Travel, With at Least Part-Time Study or Training Alongside.",
    suits: "Students Who Need Time to Decide, With a Plan for What the Year Will Add.",
    leads: "A Clearer Choice of Course or Apprenticeship the Following September.",
    check: "Most Students Take a Gap Year After 18 Instead. If You Pause at 16, Plan Your Return Before You Start.", link: ["Plan a Gap Year", "/gap-year-planner"] },
  { slug: "not-sure", name: "Not Sure Yet", kicker: "Deciding", lead: "It's Normal Not to Know. Start With What You Enjoy & How You Like to Learn.",
    glance: [["First Step", "Take the Post-GCSE Quiz"], ["Then", "Visit Open Evenings"], ["Ask", "Your School's Careers Adviser"]],
    what: "A Short Way to Narrow It Down: Compare How Each Route Teaches, Assesses & Where It Leads.",
    suits: "Anyone Weighing Up Sixth Form, College or an Apprenticeship.",
    leads: "A Shortlist of Two or Three Routes to Explore Properly.",
    check: "Most Routes Keep University Open. Choose the Way of Learning That Suits You Best.", },
];

const RULES: [string, string][] = [
  ["Learning Until 18", "In England You Stay in Education or Training Until 18: Full-Time Study, an Apprenticeship, or Part-Time Study Alongside Work or Volunteering."],
  ["English & Maths", "If You Don't Get Grade 4 in GCSE English or Maths, You Keep Studying It After 16."],
  ["Changes From 2027", "New V Levels Start in September 2027, Replacing Many BTECs Over the Next Few Years."],
];
const CTAS: [string, string][] = [["Take the Post-GCSE Quiz", "/post-gcse"], ["All Post-16 Routes", "/post-16"]];
const BAND = { t: "Choosing After GCSEs?", d: "UCP Helps Students Match Subjects & Routes to the Careers They Want, With an Advisor.", prog: "ucp" };
const card = (bg: string, c: string, t: string, d: string) => <div style={{ background: bg, borderRadius: "20px", padding: "22px" }}><div style={{ fontSize: "14px", fontWeight: 800, color: c }}>{t}</div><p style={{ fontSize: "16px", margin: "8px 0 0", color: H }}>{d}</p></div>;
const src = <section className="wrap" style={{ paddingTop: "14px" }}><p style={{ fontSize: "13px", margin: 0 }}>{"Sources: GOV.UK, the Department for Education's Post-16 Pathways Plan & the IB. Checked " + P16_CHECKED + ". Always Confirm Courses & Entry Grades With the School or College."}</p></section>;
const grid = (items: Path[]) => <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "12px", marginTop: "16px" }}>{items.map((x, i) => <a key={x.slug} href={"/post-16/pathways/" + x.slug} style={{ background: TINT[i % TINT.length], borderRadius: "16px", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ font: "800 17px 'Bricolage Grotesque',sans-serif", color: H }}>{x.name}</span><span style={{ fontSize: "14px" }}>{x.kicker + " · " + x.glance[0][1]}</span></a>)}</div>;

export function post16Hub() {
  const metadata: Metadata = withSeo({
    title: { absolute: "Options After GCSEs 2027: A Levels, T Levels & Apprenticeships · Lurnable" },
    description: "Every route after GCSEs in England, side by side: A Levels, T Levels, apprenticeships, the IB, vocational courses & the new V Levels from 2027.",
    alternates: { canonical: "https://lurnable.app/post-16" },
  });
  function Page() {
    return (
      <>
        <Frame crumbs={[["Free Tools", "/games"], ["Post-16 Routes", ""]]} kicker="England · After GCSEs" title="Options After GCSEs" sub="Every Post-16 Route, Side by Side"
          lead="Compare How Each Route Teaches, How Long It Takes & Where It Leads." glance={[["Routes Compared", "8"], ["Learning Rule", "Until Age 18"], ["New in 2027", "V Levels"]]} ctas={CTAS.slice(0, 1).concat([["Plan My A Level Subjects", "/subject-builder"]])} band={BAND}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Choose a Route</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Eight Ways Forward</h2>
            {grid(PATHS)}
          </section>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Good to Know</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>The Rules Every Route Shares</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "14px", marginTop: "16px" }}>
              {card("#eef0ff", "#4f46e5", RULES[0][0], RULES[0][1])}{card("#effcd2", "#3d5a00", RULES[1][0], RULES[1][1])}{card("#fef6e1", "#8a5a00", RULES[2][0], RULES[2][1])}
            </div>
          </section>
          {src}
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Post-16 Routes", "https://lurnable.app/post-16"]])) }} />
      </>
    );
  }
  return { metadata, Page };
}

export function post16Path(slug: string) {
  const p = PATHS.find((x) => x.slug === slug)!;
  const path = "/post-16/pathways/" + p.slug;
  const metadata: Metadata = withSeo({
    title: { absolute: p.name + " After GCSEs: How It Works & Where It Leads · Lurnable" },
    description: p.name + " after GCSEs in England: " + p.lead.replace(/\.$/, "").toLowerCase() + ". Who it suits, where it leads & what to check first.",
    alternates: { canonical: "https://lurnable.app" + path },
  });
  const more = PATHS.filter((x) => x.slug !== p.slug).slice(0, 6);
  const ctas: [string, string][] = p.link ? [CTAS[0], p.link] : CTAS;
  function Page() {
    return (
      <>
        <Frame crumbs={[["Post-16 Routes", "/post-16"], [p.name, ""]]} kicker={p.kicker + " · England"} title={p.name} sub="After GCSEs" lead={p.lead} glance={p.glance} ctas={ctas} band={BAND}>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "14px" }}>
              {card("#eef0ff", "#4f46e5", "What It Is", p.what)}{card("#effcd2", "#3d5a00", "Who It Suits", p.suits)}{card("#fef6e1", "#8a5a00", "Where It Leads", p.leads)}{card("#fde8e8", "#8a1c1c", "Check First", p.check)}
            </div>
          </section>
          <section className="wrap" style={{ paddingTop: "40px" }}>
            <div style={{ fontSize: "14px", fontWeight: 800, color: "#4f46e5" }}>Keep Comparing</div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, marginTop: "6px" }}>Other Routes After GCSEs</h2>
            {grid(more)}
          </section>
          {src}
        </Frame>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld([["Lurnable", "https://lurnable.app"], ["Post-16 Routes", "https://lurnable.app/post-16"], [p.name, "https://lurnable.app" + path]])) }} />
      </>
    );
  }
  return { metadata, Page };
}
