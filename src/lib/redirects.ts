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

  // Meet Atri: one address
  r("/atri", "/atri-ai"),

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
