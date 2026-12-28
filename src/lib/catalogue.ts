/**
 * The public catalogue behind /feeds/*.json, read by Clued, Linkuble and any other Lurnable site.
 * Contract v1: add fields freely; never rename or remove one without a v2.
 *
 * Public facts only, with the wording already published on lurnable.app. Nothing about students,
 * capacity, targets or sales belongs here. This repo is public.
 *
 * `npm run check:feeds` fails if a tool on /games is missing here, or a price here differs from the page.
 */
export const FEED_VERSION = 1;
export const CATALOGUE_UPDATED = "2026-12-28";
const SITE = "https://lurnable.app";
export const LICENCE = "© Lurnable Ltd. Lurnable sites may show these entries with a link to the page named. Read prices from the feed; do not store them.";

/** Stages a page can recommend for. UK years and Indian classes that match sit together. */
export const STAGES = {
  y7_9: "Years 7–9 / Classes 6–8",
  y10_11: "Years 10–11 / Classes 9–10",
  y12_13: "Years 12–13 / Classes 11–12",
  university: "University Students & Graduates",
} as const;
export type Stage = keyof typeof STAGES;

/** The same four topics as Clued's article feed (clued.media/feed.json), so an article can be matched to a tool or product. */
export const TOPICS = ["Careers", "AI & Work", "Choosing a Path", "Study Abroad"] as const;
export type Topic = (typeof TOPICS)[number];

/** Claims other Lurnable sites may repeat word for word. Anything else needs approval. */
export const APPROVED_CLAIMS = [
  "Guiding Families & Students Since 2005",
  "25,000 Students & Parents Reached",
  "Top Universities Worldwide Have Made Our Students Offers",
  "Funded by Innovate UK",
  "No Commissions From Universities",
  "Prices Shown Up Front",
];

export type Money = { amount_minor: number; currency: string };

export type Product = {
  id: "atlas" | "full" | "polymaths" | "ucp" | "uep";
  kind: "assessment" | "programme";
  name: string;
  full_name: string;
  short_description: string;
  description: string;
  ages: { min: number | null; note: string };
  stages: Stage[];
  problems: string[];
  includes: string[];
  duration: string;
  how_to_buy: "online_checkout" | "free_consultation";
  payment: string;
  page_url: string;
  /** Where the visitor buys or enquires. For enquiries, add `source` (see the integration handover). */
  action_url: string;
  consultation_url: string;
  cta_label: string;
  topics: Topic[];
  /** What the page must not be made to promise, and who it doesn't suit. */
  limits: string[];
  related: string[];
  faqs: { q: string; a: string }[];
};

const consult = (programme: string) => `https://lurnable.ai/ask?programme=${programme}`;

export const PRODUCTS: Product[] = [
  {
    id: "atlas", kind: "assessment", name: "Lurnable Atlas", full_name: "Lurnable Atlas Career Assessment",
    short_description: "All Four Decisions in One Report",
    description: "An online assessment taken at home. One report covers careers, subjects, courses & countries, and universities, with the reasons behind each suggestion, a 30-day plan and a section for parents.",
    ages: { min: null, note: "Students 13 and over can sign in with their own Google account. Under 13, a parent gives consent first. Classes 6–8 (and equivalent years) take a shorter version covering interests, strengths and subjects. A parent or carer looks after the payment." },
    stages: ["y7_9", "y10_11", "y12_13", "university"],
    problems: ["They're good at everything, so how do they pick?", "GCSE and A-Level choices are due, and they have no idea.", "Everyone has an opinion. We want something objective."],
    includes: ["All Four Decisions in One Report", "Career Fields & Job Profiles With Reasons", "Best Subject Combinations for Your Board", "Course, Country & University Shortlists", "Next Steps & Parent Section"],
    duration: "Online, at the student's own pace. No completion time is published.",
    how_to_buy: "online_checkout", payment: "One payment by card (Stripe), after signing in with Google.",
    page_url: `${SITE}/career-assessments`, action_url: `${SITE}/career-assessments#price`, consultation_url: consult("advisory"),
    cta_label: "See Prices & Buy", topics: ["Careers", "Choosing a Path", "Study Abroad"],
    limits: ["Shows career fields that suit a student and why; it does not name one exact job.", "It is a starting point for a decision, not a prediction of grades, offers or jobs."],
    related: ["full", "ucp"],
    faqs: [
      { q: "Who is it for?", a: "Young people from first subject choices to their first job." },
      { q: "What about Classes 6–8?", a: "A shorter, simpler Atlas that explores interests, strengths and subjects. Course, college and country choices come later. A parent gives consent and sees the report. Same price." },
      { q: "Will it tell my child exactly which job to do?", a: "No. It shows career fields that suit them and why, so they can explore with confidence rather than lock in too early." },
      { q: "Do parents see the answers?", a: "Answers aren't shown to parents. They see the Atlas report when it's ready." },
    ],
  },
  {
    id: "full", kind: "assessment", name: "Full Atlas", full_name: "Full Atlas Career Assessment",
    short_description: "Everything in Lurnable Atlas, Plus an Advisor",
    description: "Everything in Lurnable Atlas, with deeper insights into strengths, curiosity, resilience and emotional awareness, a 30-minute session with a Lurnable advisor and a follow-up check-in after 6 months.",
    ages: { min: null, note: "As Lurnable Atlas." },
    stages: ["y7_9", "y10_11", "y12_13", "university"],
    problems: ["We'd like someone to talk the report through with us."],
    includes: ["Everything in Lurnable Atlas", "Deeper Insights: Strengths, Curiosity, Resilience & Emotional Awareness", "30-Minute Session With a Lurnable Advisor", "Follow-Up Check-In After 6 Months"],
    duration: "Online, at the student's own pace, plus a 30-minute session and a check-in after 6 months.",
    how_to_buy: "online_checkout", payment: "One payment by card (Stripe), after signing in with Google.",
    page_url: `${SITE}/career-assessments`, action_url: `${SITE}/career-assessments#price`, consultation_url: consult("advisory"),
    cta_label: "See Prices & Buy", topics: ["Careers", "Choosing a Path", "Study Abroad"],
    limits: ["As Lurnable Atlas.", "Includes one 30-minute advisor session, not ongoing advice."],
    related: ["atlas", "ucp"],
    faqs: [{ q: "Can we talk to someone afterwards?", a: "Yes. Full Atlas includes a 30-minute session with a Lurnable advisor, and anyone can book a free consultation." }],
  },
  {
    id: "polymaths", kind: "programme", name: "Polymaths", full_name: "Polymaths Skills & Exploration Programme",
    short_description: "Projects, Visits & Skills Credentials for Curious 12+ Students",
    description: "Real problems to solve across subjects and industries, with an advisor, so a young person's direction comes from experience before they have to choose.",
    ages: { min: 12, note: "Ages 12+." }, stages: ["y7_9", "y10_11"],
    problems: ["My child is good at lots of things, but loves nothing in particular.", "All they know about jobs is what they see at home or on screen.", "School feels like exams, not real life."],
    includes: ["Fortnightly 60-Minute Sessions, Online", "A Dedicated Lurnable Advisor", "Real-World Problem Projects", "Visits, Work Experience & Tasters", "Skills Credentials", "Regular Updates for Parents"],
    duration: "Fortnightly 60-minute sessions, for up to three years.",
    how_to_buy: "free_consultation", payment: "Agreed after a free consultation; a written Proposal & Invoice is sent.",
    page_url: `${SITE}/polymaths`, action_url: consult("polymaths"), consultation_url: consult("polymaths"),
    cta_label: "Book a Free Consultation", topics: ["Careers", "Choosing a Path"],
    limits: ["Do not describe sessions as one-to-one; they may run in small groups.", "Not for a student who must choose subjects or apply now: suggest UCP or UEP."],
    related: ["ucp"],
    faqs: [
      { q: "Is Polymaths one-to-one?", a: "Sessions may run one-to-one or in small groups. We'll explain the options in your free consultation." },
      { q: "Can we join from outside the UK?", a: "Yes. Sessions run online, so families join from anywhere." },
    ],
  },
  {
    id: "ucp", kind: "programme", name: "UCP", full_name: "UCP · Ultimate Career Pathway",
    short_description: "Weekly Sessions for 13+ Students Facing Subject or Career Choices",
    description: "A dedicated advisor works with the student every week until they reach decisions on careers, subjects and courses they understand, own and can explain.",
    ages: { min: 13, note: "Ages 13+." }, stages: ["y7_9", "y10_11", "y12_13"],
    problems: ["We keep going round in circles on subjects, courses and careers.", "They say 'I don't know' to every question about the future.", "We want them to choose for themselves, not just follow us."],
    includes: ["Weekly Sessions, About 45 Minutes", "A Dedicated Lurnable Advisor", "Activities Between Sessions", "Five Personal Profiles", "A Final Report & Plan"],
    duration: "12+ weeks: a weekly session of about 45 minutes, plus 1–2 hours of activities.",
    how_to_buy: "free_consultation", payment: "One payment, agreed after a free consultation; a written Proposal & Invoice is sent.",
    page_url: `${SITE}/ucp`, action_url: consult("ucp"), consultation_url: consult("ucp"),
    cta_label: "Book a Free Consultation", topics: ["Careers", "Choosing a Path"],
    limits: ["Never described as free to start; the consultation is free, the programme is paid.", "A student already applying to university is better suited to UEP."],
    related: ["atlas", "uep"],
    faqs: [
      { q: "What happens after 12 weeks?", a: "Most families finish with clear decisions. Some move on to UEP when university applications get closer." },
      { q: "How much time does it take?", a: "About 45 minutes a week in session, plus 1–2 hours of activities." },
      { q: "Should we do a career assessment first?", a: "It helps but isn't required. We'll advise in your free consultation." },
      { q: "Can we join from outside the UK?", a: "Yes. UCP runs online, so families join from anywhere." },
    ],
  },
  {
    id: "uep", kind: "programme", name: "UEP", full_name: "UEP · Ultimate Education Pathway",
    short_description: "Built Around a Signature Project, for 15+ Students Before Applications",
    description: "Helps a student build a Signature Project, a stronger profile and university applications that sound like them.",
    ages: { min: 15, note: "Ages 15+." }, stages: ["y10_11", "y12_13"],
    problems: ["University applications are coming, and their profile doesn't stand out yet.", "They've done lots of activities, but there's no story connecting them.", "We want applications in their voice, not a template."],
    includes: ["Regular Online Sessions", "A Dedicated Lurnable Advisor", "A Signature Project, Start to Finish", "Profile Building, Step by Step", "Support for Published Outcomes"],
    duration: "One or two years; intensive, planned around exams and term dates.",
    how_to_buy: "free_consultation", payment: "Agreed after a free consultation; a written Proposal & Invoice is sent.",
    page_url: `${SITE}/uep`, action_url: consult("uep"), consultation_url: consult("uep"),
    cta_label: "Book a Free Consultation", topics: ["Choosing a Path", "Study Abroad"],
    limits: ["No promise of a university place; every offer is the student's own achievement.", "Lurnable never writes personal statements or assessed work.", "Under 15, or no direction chosen yet: suggest UCP."],
    related: ["ucp"],
    faqs: [
      { q: "One year or two?", a: "Two years gives more time for a bigger Signature Project. We'll advise in your free consultation." },
      { q: "Does it work around exams?", a: "Yes. UEP is intensive but planned around each student's school calendar." },
      { q: "Do you support applications outside the UK?", a: "Yes. Our students have received offers across the UK, Europe, Asia and Australasia." },
    ],
  },
];

/** Atlas: fixed local prices (founder, 24 Dec 2026). The live amounts come from lurnable.ai; these are the fallback. */
export const ATLAS_FIXED: Record<"atlas" | "full", Record<string, number>> = {
  atlas: { GBP: 4900, INR: 500000, USD: 4900, AED: 19900, EUR: 4900 },
  full: { GBP: 9900, INR: 1000000, USD: 9900, AED: 39900, EUR: 9900 },
};

/** Programmes: charged in GBP. Other currencies on the pages are approximate, so the feed gives GBP only. */
export const PROGRAMME_PRICES: Record<"polymaths" | "ucp" | "uep", { label: string; amount_minor: number; per: "programme" | "year" }[]> = {
  polymaths: [{ label: "Per Year", amount_minor: 150000, per: "year" }],
  ucp: [{ label: "Whole Programme", amount_minor: 95000, per: "programme" }],
  uep: [
    { label: "One-Year Option", amount_minor: 200000, per: "programme" },
    { label: "Two-Year Option, Per Year", amount_minor: 150000, per: "year" },
  ],
};

export type Tool = {
  id: string; name: string; question: string; group: string; url: string;
  stages: Stage[]; countries: string[]; topics: Topic[]; for_parents: boolean;
  free: true; registration: "none" | "required";
  /** live: works without signing in, new design. live_old_design: works, old design. sign_up_page: opens a sign-up page, not a tool. */
  status: "live" | "live_old_design" | "sign_up_page";
  /** Whether other sites should feature it now. */
  recommend: boolean;
  next_step: Product["id"] | "linkuble";
};

type Row = [name: string, question: string, path: string, stages: Stage[], countries: string[], next: Tool["next_step"], extra?: Partial<Tool>];
const ALL = ["ALL"];
const G: Record<string, Row[]> = {
  "Careers & Subjects": [
    ["Career Explorer", "Which Careers Suit Me?", "/career-explorer", ["y7_9", "y10_11", "y12_13"], ALL, "atlas", { status: "sign_up_page", registration: "required", recommend: false }],
    ["Career Draft", "Which Career Type Am I?", "/career-draft", ["y7_9", "y10_11", "y12_13"], ALL, "atlas"],
    ["Ambition Engine", "How Do I Get There?", "/ambition-engine", ["y7_9", "y10_11", "y12_13"], ALL, "atlas"],
    ["Subject Builder", "Which Subjects Should I Take?", "/subject-builder", ["y7_9", "y10_11"], ALL, "atlas"],
    ["Post-GCSE Pathways Quiz", "What Comes After GCSEs?", "/post-gcse", ["y10_11"], ["GB"], "ucp"],
    ["After Graduation Quiz", "What Should I Do After University?", "/after-graduation", ["university"], ALL, "atlas"],
  ],
  "Universities & Admissions": [
    ["Admission Chances Guide", "Which Admission Calculator Do I Need?", "/admission-calculator", ["y12_13"], ALL, "uep"],
    ["University XI", "Which Uni Is My Number One?", "/university-xi", ["y10_11", "y12_13"], ALL, "uep"],
    ["Compare Universities", "Which Uni Wins Head-to-Head?", "/compare", ["y12_13"], ALL, "uep"],
    ["Course Explorer", "Which Courses Fit Me?", "/course-explorer", ["y12_13"], ALL, "uep", { status: "sign_up_page", registration: "required", recommend: false }],
    ["Shortlist Builder", "Which Universities Should Be on My List?", "/shortlist-builder", ["y12_13"], ALL, "uep", { status: "live_old_design", recommend: false }],
    ["LSE Calculator", "How Do I Compare for LSE?", "/lse-calculator", ["y12_13"], ["GB"], "uep"],
    ["Imperial Calculator", "How Do I Compare for Imperial?", "/imperial-calculator", ["y12_13"], ["GB"], "uep"],
    ["Ivy League Calculator", "How Do I Compare for the Ivy League?", "/ivy-calculator", ["y12_13"], ["US"], "uep", { topics: ["Study Abroad"] }],
    ["UCAS Points Calculator", "How Many UCAS Points Do I Have?", "/ucas-points-calculator", ["y12_13"], ["GB"], "uep"],
    ["GPA Converter", "What Is My GPA in UK Grades?", "/gpa-converter", ["y12_13", "university"], ["GB", "US", "IN"], "uep"],
  ],
  "Oxford & Cambridge": [
    ["Oxford College Selector", "Which Oxford College Suits Me?", "/oxford-college-selector", ["y12_13"], ["GB"], "uep"],
    ["Cambridge College Selector", "Which Cambridge College Suits Me?", "/cambridge-college-selector", ["y12_13"], ["GB"], "uep"],
    ["Oxford Calculator", "How Do I Compare for Oxford?", "/oxford-calculator", ["y12_13"], ["GB"], "uep"],
    ["Cambridge Calculator", "How Do I Compare for Cambridge?", "/cambridge-calculator", ["y12_13"], ["GB"], "uep"],
    ["College Explorer by Subject", "Which Colleges Made the Most Offers in My Subject?", "/oxbridge-college-explorer", ["y12_13"], ["GB"], "uep"],
    ["Oxbridge Observatory", "How Competitive Is Each College, by Subject?", "/oxbridge-observatory", ["y12_13"], ["GB"], "uep"],
    ["College Profiles", "What Is Each College Really Like?", "/colleges/oxford", ["y12_13"], ["GB"], "uep"],
  ],
  "Medicine": [
    ["Medicine Application Planner", "How Does My UCAT Compare? Plan My Medicine Application", "/medicine-chances", ["y12_13"], ["GB"], "uep"],
    ["UCAT Guide", "Which Medical Schools Use the UCAT, & How?", "/ucat", ["y12_13"], ["GB"], "uep"],
    ["Medical Schools Guide", "What Does Each Medical School Look For?", "/medical-schools", ["y10_11", "y12_13"], ["GB"], "uep"],
    ["Oxbridge Medicine Guide", "What About Medicine at Oxford or Cambridge?", "/oxbridge-medicine", ["y12_13"], ["GB"], "uep"],
  ],
  "Money": [
    ["Student Finance", "What Will University Really Cost?", "/student-finance-calculator", ["y12_13", "university"], ["GB"], "linkuble", { for_parents: true }],
    ["Cost of Living", "How Much Will I Spend on Living?", "/cost-of-living", ["y12_13", "university"], ALL, "linkuble", { for_parents: true }],
    ["University ROI", "Is My Degree Worth It? Earnings by Subject", "/university-roi", ["y12_13"], ["GB"], "linkuble", { for_parents: true }],
    ["Freedom Number", "What's My Freedom Number?", "/freedom-number", ["y12_13", "university"], ALL, "linkuble"],
    ["Gap Year Planner", "Should I Take a Gap Year?", "/gap-year-planner", ["y12_13"], ALL, "linkuble", { for_parents: true }],
  ],
  "Study Abroad": [
    ["Country Map", "Where Should I Study? Find My Best-Fit Country", "/where-to-study", ["y10_11", "y12_13", "university"], ALL, "uep", { for_parents: true }],
    ["Country Guides", "What Is It Like to Study in Each Country?", "/countries", ["y12_13", "university"], ALL, "uep", { status: "live_old_design", recommend: false }],
  ],
  "India Entrance & Admissions": [
    ["IIT Predictor", "Which IIT Could I Get?", "/iit-predictor", ["y12_13"], ["IN"], "uep"],
    ["IIM Predictor", "Which IIMs Does My CAT Score Clear?", "/iim-predictor", ["university"], ["IN"], "atlas"],
    ["IIM Observatory", "How Do IIM Undergraduate Routes Compare?", "/iim-observatory", ["y12_13"], ["IN"], "uep"],
    ["CUET Hub", "Which Courses Can I Reach Through CUET?", "/cuet", ["y12_13"], ["IN"], "uep"],
    ["India Career ROI", "Is My Indian Degree Worth the Cost?", "/india-roi", ["y12_13"], ["IN"], "uep", { for_parents: true }],
    ["IIT vs The World", "How Does IIT Compare With the World?", "/iit-vs-world", ["y12_13"], ["IN"], "uep", { topics: ["Study Abroad", "Choosing a Path"], for_parents: true }],
    ["Entrance Exams Guide", "Which Entrance Exams Should I Know About?", "/entrance-exams", ["y10_11", "y12_13"], ["IN"], "uep", { for_parents: true }],
  ],
};

const TOPIC_OF: Record<string, Topic[]> = {
  "Careers & Subjects": ["Careers", "Choosing a Path"],
  "Study Abroad": ["Study Abroad"],
};

export const TOOLS: Tool[] = Object.entries(G).flatMap(([group, rows]) =>
  rows.map(([name, question, path, stages, countries, next_step, extra]) => ({
    id: path.slice(1).replace(/\//g, "-"), name, question, group, url: SITE + path, stages, countries,
    topics: TOPIC_OF[group] ?? ["Choosing a Path" as const], for_parents: false, free: true as const, registration: "none" as const, status: "live" as const, recommend: true, next_step, ...extra,
  })));

/** The free first step of Atlas: on the Career Assessments page, no sign-up, nothing saved. */
export const FREE_STEP = {
  id: "free-step", name: "What Kind of Work Fits Me?", question: "What Kind of Work Fits Me?", group: "Career Assessments",
  url: `${SITE}/career-assessments#free-step`, stages: ["y7_9", "y10_11", "y12_13", "university"] as Stage[], countries: ["GB", "IN", "AE"],
  topics: ["Careers"] as Topic[], for_parents: true, free: true as const, registration: "none" as const, status: "live" as const, recommend: true, next_step: "atlas" as const,
};
