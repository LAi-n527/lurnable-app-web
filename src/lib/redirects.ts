// Old lurnable.app URLs and where they now go (approved 22 Dec 2026).
// Source of truth: project doc claude/lurnable-app-url-inventory-dec-2026.md.
// All permanent (301/308) so Google moves each page's value to the new address.

type Q = { type: "query"; key: string };
type R = { source: string; destination: string; permanent: true; missing?: Q[] };
const r = (source: string, destination: string): R => ({ source, destination, permanent: true });

const CLUED = "https://clued.media";
const FRONT_DESK = "https://lurnable.ai/ask?source=lurnable.app&programme=advisory";

export const redirectList: R[] = [
  // Merged tools (earlier decisions)
  r("/study-destination", "/where-to-study"),
  r("/career-roi", "/university-roi"),

  // Guides live on my.lurnable.app, readable signed out (founder, 31 Dec 2026)
  r("/guides", "https://my.lurnable.app/guides"),
  r("/guides/:slug", "https://my.lurnable.app/guides/:slug"),
  // Courses, universities, degree subjects & opportunities live on my.lurnable.app (founder, 2 Jan 2027).
  // The old app had no working page at these addresses; its own detail pages (numeric ids) stay on Replit.
  r("/courses", "https://my.lurnable.app/courses"),
  r("/courses/search", "https://my.lurnable.app/courses/search"),
  r("/universities", "https://my.lurnable.app/universities"),
  r("/universities/:country(uk|us|india|canada|australia|germany|singapore|uae|ireland|netherlands|new-zealand|china|philippines|russia|georgia|kazakhstan|kyrgyzstan|uzbekistan|bangladesh)", "https://my.lurnable.app/universities/:country"),
  r("/subjects", "https://my.lurnable.app/subjects"),
  r("/subjects/:slug([a-z][a-z-]*)", "https://my.lurnable.app/subjects/:slug"),
  r("/opportunities", "https://my.lurnable.app/opportunities"),

  // Meet Atri: one address
  r("/atri", "/atri-ai"),

  // Old medical school addresses → the rebuilt school pages (29 Dec 2026)
  r("/medical-schools/brighton-sussex-medical-school", "/medical-schools/brighton-and-sussex-medical-school"),
  r("/medical-schools/brunel-university", "/medical-schools/brunel-university-of-london"),
  r("/medical-schools/edge-hill-university-foundation-year", "/medical-schools/edge-hill-university"),
  r("/medical-schools/kent-medway-medical-school", "/medical-schools/kent-and-medway-medical-school"),
  r("/medical-schools/kings-college-london-graduate-entry", "/medical-schools/kings-college-london"),
  r("/medical-schools/newcastle-university-graduate-entry", "/medical-schools/newcastle-university"),
  r("/medical-schools/norwich-medical-school-uea", "/medical-schools/university-of-east-anglia"),
  r("/medical-schools/queen-mary-university-london", "/medical-schools/queen-mary-university-of-london"),
  r("/medical-schools/queen-mary-university-london-graduate-entry", "/medical-schools/queen-mary-university-of-london"),
  r("/medical-schools/st-georges-university-london", "/medical-schools/city-st-georges-university-of-london"),
  r("/medical-schools/st-georges-university-london-graduate-entry", "/medical-schools/city-st-georges-university-of-london"),
  r("/medical-schools/ucl", "/medical-schools/university-college-london"),
  r("/medical-schools/compare", "/medical-schools"),
  r("/medical-schools/uclan", "/medical-schools/university-of-lancashire"),
  r("/medical-schools/uclan-foundation-year", "/medical-schools/university-of-lancashire"),
  r("/medical-schools/university-of-leicester-foundation-year", "/medical-schools/university-of-leicester"),
  r("/medical-schools/university-of-liverpool-graduate-entry", "/medical-schools/university-of-liverpool"),
  r("/medical-schools/university-of-nottingham-foundation-year", "/medical-schools/university-of-nottingham"),
  r("/medical-schools/university-of-nottingham-graduate-entry", "/medical-schools/university-of-nottingham"),
  r("/medical-schools/university-of-sheffield-graduate-entry", "/medical-schools/university-of-sheffield"),
  r("/medical-schools/university-of-southampton-graduate-entry", "/medical-schools/university-of-southampton"),
  r("/medical-schools/university-of-st-andrews-gateway", "/medical-schools/university-of-st-andrews"),
  r("/medical-schools/university-of-st-andrews-graduate-entry", "/medical-schools/university-of-st-andrews"),

  // IIM Route Finder merged into the IIM predictor (29 Dec 2026)
  r("/iim-observatory/route-finder", "/iim-predictor"),

  // News & blog → Clued
  r("/news", CLUED),
  r("/news/:path*", CLUED),
  r("/blog", CLUED),
  r("/blog/:path*", CLUED),
  r("/insights", CLUED),
  r("/insights/:path*", CLUED),

  // Renamed or merged tools
  r("/what-are-my-chances", "/admission-calculator"),
  r("/tools/admission-chances", "/admission-calculator"),
  r("/gpo-converter", "/gpa-converter"),
  r("/ucas-tariff-points-table-2026", "/ucas-points-calculator"),
  r("/cricket-career", "/university-xi"),
  r("/cricket-country", "/university-xi"),
  r("/cricket-xi", "/university-xi"),
  r("/tools/subject-selector", "/subject-builder"),
  r("/tools/careers-by-subjects", "/subject-builder"),
  r("/tools/subject-guidance", "/subject-builder"),
  r("/tools/education-board-comparison", "/subject-builder"),
  r("/tools/:subject(law|ppe|computer-science|engineering|mathematics|economics|architecture|psychology)-pathway", "/subject-builder"),
  r("/tools/country-selector", "/where-to-study"),
  r("/tools/medicine-pathway", "/medicine-chances"),
  r("/tools/roi-calculator", "/university-roi"),
  r("/tools/career-explorer", "/career-draft"),
  r("/tools/next-steps-pathways-decide", "/post-gcse"),
  r("/tools/next-steps-pathways-explore", "/post-gcse"),
  r("/tools/choices-by-age", "/post-gcse"),
  r("/tools/application-readiness", "/uep"),
  r("/tools/application-story-engine", "/uep"),
  r("/tools/university-research", "/compare"),
  r("/tools", "/games"),
  r("/study-abroad-medical", "/medicine-chances"),

  // Old marketing pages
  // Stripe still returns some gift/cancel flows to /pricing?cancelled|gift-sent|error: those stay with the old app.
  { ...r("/pricing", "/career-assessments"), missing: ["cancelled", "gift-sent", "error"].map((key) => ({ type: "query" as const, key })) },
  r("/aspire", "/uep"),
  r("/ucp-teens", "/ucp"),
  r("/ucp-athletes", "/ucp"),
  r("/for-students", "/advisory"),
  r("/for-parents", "/advisory"),
  r("/for-india", "/advisory"),
  r("/for-uae", "/advisory"),
  r("/for-schools", "https://lurnable.ai"),
  r("/for-educators", "https://lurnable.ai"),
  r("/counselling-options-compared", "/advisory"),
  r("/is-university-counselling-worth-it", "/advisory"),
  r("/advisory/decision-clarity-call", FRONT_DESK),
  r("/about", "https://www.lurnable.com/about"),
  // Institutional IP notice belongs with the schools platform; Terms §4 covers copyright & trade marks here.
  r("/intellectual-property", "/terms-of-service#s4"),
  r("/frameworks", "https://www.lurnable.com/about"),
  r("/career-education-decision-intelligence", "https://www.lurnable.com/about"),
  r("/course-explorer-info", "/career-assessments"),
  r("/universities-explorer-info", "/career-assessments"),
  r("/shortlist-builder-info", "/career-assessments"),
  r("/decide-matrix-info", "/career-assessments"),
];

// Kept live but hidden from Google: thin one-item pages that the hubs already cover.
export const noindexPaths = ["/cuet/:university/:course", "/post-16/provider/:id"];
