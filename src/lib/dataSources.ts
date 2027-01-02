// Every source behind lurnable.app, in one place (29 Dec 2026). Pages show only
// "Checked <date> · Sources & Method →", linking to the section here that covers them.
// Add a row when a page starts using a new source; keep each section's id stable.

export type SourceLink = [label: string, url: string];
export type SourceRow = {
  data: string;
  used: [href: string, label: string][];
  cycle: string;
  src: SourceLink[] | string; // official links, or a plain note when there is no single page
};
export type SourceSection = { id: string; title: string; intro: string; rows: SourceRow[]; note?: string };

export const DATA_SOURCES_CHECKED = "2 January 2027";

const UCAT_USED: [string, string][] = [["/medicine-chances", "Medicine Application Planner"], ["/ucat", "UCAT & Medicine"]];
const MATCH: [string, string][] = [["/compare", "University Match-Ups"]];

export const SOURCE_SECTIONS: SourceSection[] = [
  {
    id: "s2",
    title: "Free Tools, Admissions & Medicine",
    intro: "The official figures our calculators and medicine pages use, the cycle each covers and where it comes from.",
    rows: [
      { data: "Student Finance England maintenance & tuition loan rates", used: [["/student-finance-calculator", "Student Finance Calculator"], ["/university-roi", "Is My Degree Worth It?"]], cycle: "2026-27", src: [["GOV.UK", "https://www.gov.uk/student-finance/new-fulltime-students"]] },
      { data: "UK Student visa money requirement", used: [["/cost-of-living", "Cost of Living Calculator"]], cycle: "From 30 Nov 2026", src: [["GOV.UK", "https://www.gov.uk/student-visa/money"]] },
      { data: "DfE LEO graduate earnings by subject (CAH3)", used: [["/university-roi", "Is My Degree Worth It?"]], cycle: "2023-24 tax year", src: [["DfE", "https://explore-education-statistics.service.gov.uk/find-statistics/graduate-labour-markets"]] },
      { data: "Oxford course success rates (3-year averages) & typical offers", used: [["/oxford-calculator", "Oxford Admissions Calculator"], ["/oxbridge-observatory", "Oxbridge Observatory"], ["/admission-calculator", "Admission Chances Calculator"]], cycle: "2023-25", src: [["University of Oxford", "https://www.ox.ac.uk/admissions/undergraduate/courses"]] },
      { data: "Oxford admissions tests", used: [["/oxford-calculator", "Oxford Admissions Calculator"], ["/oxbridge-guide", "Oxbridge Guide"]], cycle: "2027 entry", src: [["University of Oxford", "https://www.ox.ac.uk/admissions/undergraduate/applying-to-oxford/guide/admissions-tests"]] },
      { data: "Cambridge applications & offers by course and college", used: [["/cambridge-calculator", "Cambridge Admissions Calculator"], ["/oxbridge-observatory", "Oxbridge Observatory"], ["/admission-calculator", "Admission Chances Calculator"]], cycle: "2025 cycle", src: [["University of Cambridge", "https://www.undergraduate.study.cam.ac.uk/apply/statistics"]] },
      { data: "LSE applications & places per programme; standard offers", used: [["/lse-calculator", "LSE Admissions Calculator"], ["/admission-calculator", "Admission Chances Calculator"]], cycle: "2025 / 2027 entry", src: [["LSE", "https://www.lse.ac.uk/study-at-lse/undergraduate"]] },
      { data: "Imperial applications & offers by department; minimum entry standards", used: [["/imperial-calculator", "Imperial Admissions Calculator"], ["/admission-calculator", "Admission Chances Calculator"]], cycle: "2025 / 2027 entry", src: [["Imperial College London", "https://www.imperial.ac.uk/admin-services/strategic-planning/statistics/transparency-information/"]] },
      { data: "Ivy League admit rates (Harvard & Cornell pending)", used: [["/ivy-calculator", "Ivy League Admissions Calculator"]], cycle: "Class of 2030", src: "Each university's admissions announcement" },
      { data: "UCAS Tariff", used: [["/ucas-points-calculator", "UCAS Points Calculator"]], cycle: "Current", src: [["UCAS", "https://www.ucas.com/ucas/tariff-calculator"]] },
      { data: "Clearing 2027 dates & how Clearing works", used: [["/clearing", "Clearing 2027"]], cycle: "2027 entry", src: [["UCAS", "https://www.ucas.com/events/2027-entry-clearing-opens-477551"], ["Complete University Guide", "https://www.thecompleteuniversityguide.co.uk/student-advice/final-choice/clearing-faqs"], ["University of Stirling", "https://www.stir.ac.uk/clearing/clearing-advice/clearing-dates/"]] },
      { data: "Staying in education or training until 18; deferred entry", used: [["/gap-year-planner", "Gap Year Planner"], ["/post-gcse", "Post-GCSE Pathways"]], cycle: "Current", src: [["GOV.UK", "https://www.gov.uk/know-when-you-can-leave-school"], ["UCAS", "https://www.ucas.com/undergraduate/applying-university/when-apply/deferred-entry"]] },
      { data: "Studying abroad: UK degree length & work after study (UK, US, Canada)", used: [["https://my.lurnable.app/guides/studying-abroad-4-p-method", "Studying Abroad: The 4-P Method"]], cycle: "Current rules", src: [["UCAS", "https://www.ucas.com/international/international-advisers/supporting-international-students/the-uk-degree-system"], ["Graduate Visa", "https://www.gov.uk/graduate-visa"], ["Study in the States", "https://studyinthestates.dhs.gov/students/work/applying-for-practical-training"], ["IRCC PGWP", "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/about.html"]] },
      { data: "UK medicine courses for 2027 entry (route, length, test, interview)", used: [["/medical-schools", "Medical Schools"], ["/oxbridge-medicine", "Oxbridge Medicine"], ["/ucat/medical-schools", "UCAT by Medical School"]], cycle: "2027 entry", src: [["Medical Schools Council", "https://www.medschools.ac.uk/for-students/applying-to-medical-school/entry-requirements/"]] },
      { data: "UCAT test-cohort deciles", used: UCAT_USED, cycle: "2026 (final)", src: [["UCAT Consortium", "https://www.ucat.ac.uk/results/test-statistics/"]] },
      { data: "UCAT 2025 test statistics (first year without Abstract Reasoning, so compare only with 2025 onwards)", used: [["/ucat", "UCAT & Medicine"]], cycle: "2025", src: [["UCAT Consortium", "https://www.ucat.ac.uk/results/test-statistics-2025/"]] },
      { data: "Published UCAT minimums & past interview thresholds by medical school", used: [["/ucat", "UCAT & Medicine"]], cycle: "2027 entry (minimums); 2026 entry (past thresholds)", src: [["UCAT Consortium", "https://www.ucat.ac.uk/results/how-universities-use-the-ucat/"]] },
    ],
    note: "Past figures show what happened, not a prediction for you. Always confirm entry rules with each university before you apply.",
  },
  {
    id: "s3",
    title: "Universities, Rankings & Oxbridge Colleges",
    intro: "Behind the university match-ups, UK university rankings, the Oxbridge guide and the Oxford & Cambridge college pages.",
    rows: [
      { data: "Discover Uni dataset (OfS/HESA, CC BY 4.0): continuation, Graduate Outcomes, National Student Survey & TEF 2023, whole-university", used: MATCH, cycle: "2023-2026", src: [["Discover Uni", "https://www.discoveruni.gov.uk/about-our-data/"]] },
      { data: "DfE Longitudinal Education Outcomes: median earnings 5 years after graduating, by university", used: MATCH, cycle: "2022-23 tax year", src: [["DfE", "https://explore-education-statistics.service.gov.uk/find-statistics/graduate-outcomes-leo"]] },
      { data: "U.S. Department of Education College Scorecard: admission, retention, completion, net price & earnings", used: MATCH, cycle: "2026 release", src: [["College Scorecard", "https://collegescorecard.ed.gov/data/"]] },
      { data: "Complete University Guide 2027 (UK positions)", used: [["/compare", "University Match-Ups"], ["/uk-universities", "UK University Rankings"]], cycle: "2027", src: [["Complete University Guide", "https://www.thecompleteuniversityguide.co.uk/league-tables/rankings"]] },
      { data: "Guardian University Guide 2027", used: [["/uk-universities", "UK University Rankings"]], cycle: "2027", src: [["The Guardian", "https://www.theguardian.com/education/universityguide"]] },
      { data: "QS World University Rankings 2027 (US & Australian positions)", used: MATCH, cycle: "2027", src: [["QS", "https://www.topuniversities.com/world-university-rankings"]] },
      { data: "Russell Group members; UCAS application deadline", used: [["/uk-universities", "UK University Rankings"]], cycle: "2027 entry", src: [["Russell Group", "https://russellgroup.ac.uk/about/our-universities/"], ["UCAS", "https://www.ucas.com/events/2027-entry-deadline-for-all-undergraduate-courses-except-those-with-a-15-october-deadline-475546"]] },
      { data: "Cambridge admission tests & UCAS application", used: [["/oxbridge-guide", "Oxbridge Guide"]], cycle: "2027 entry", src: [["Admission Tests", "https://www.undergraduate.study.cam.ac.uk/apply/how/admission-tests"], ["UCAS Application", "https://www.undergraduate.study.cam.ac.uk/apply/how/ucas-application"]] },
      { data: "Oxford admissions statistics, incl. college figures", used: [["/oxbridge-guide", "Oxbridge Guide"], ["/oxford-college-selector", "Oxford College Selector"], ["/oxbridge-college-explorer", "Oxford College Explorer"]], cycle: "2026 report", src: [["University of Oxford", "https://www.ox.ac.uk/about/facts-and-figures/admissions-statistics/undergraduate-students"]] },
      { data: "Oxford & Cambridge college facts (size, sites, accommodation, courses), compiled by Lurnable from each college's own pages", used: [["/colleges/oxford", "Oxford Colleges"], ["/colleges/cambridge", "Cambridge Colleges"], ["/oxford-college-selector", "Oxford College Selector"], ["/cambridge-college-selector", "Cambridge College Selector"]], cycle: "Checked Dec 2026", src: [["Oxford Colleges", "https://www.ox.ac.uk/admissions/undergraduate/colleges/a-z-of-colleges"], ["Cambridge Colleges", "https://www.undergraduate.study.cam.ac.uk/colleges"]] },
      { data: "Norrington Table 2021/22 (discontinued November 2024)", used: [["/colleges/oxford#norrington", "Oxford Colleges"]], cycle: "2021/22", src: [["Lincoln College", "https://lincoln.ox.ac.uk/news/lincoln-places-2nd-in-the-norrington-table"], ["Cherwell", "https://cherwell.org/2024/11/27/college-heads-scrap-the-norrington-table"]] },
    ],
    note: "The Lurnable LIRA profile on the match-ups is our own reading of the official figures above, shown with its confidence; it is not a ranking and not a statement by any provider. Whole-university figures can differ from your course.",
  },
  {
    id: "s4",
    title: "Schools, Grammar Schools & Post-16",
    intro: "Behind the grammar school directory, school & college profiles and the post-16 pathway pages.",
    rows: [
      { data: "School & college details (type, age range, admissions)", used: [["/grammar-schools", "Grammar Schools"], ["/grammar-schools/compare", "Compare Grammar Schools"]], cycle: "Current", src: [["Get Information About Schools", "https://get-information-schools.service.gov.uk/"]] },
      { data: "School performance, Key Stage 4 results", used: [["/grammar-schools", "Grammar Schools"]], cycle: "Latest published year", src: [["Compare School Performance", "https://www.compare-school-performance.service.gov.uk/"], ["DfE Key Stage 4", "https://explore-education-statistics.service.gov.uk/find-statistics/key-stage-4-performance"]] },
      { data: "16 to 18 results & destination measures", used: [["/grammar-schools", "Grammar Schools"], ["/post-16", "Post-16 Choices"]], cycle: "Latest published year", src: [["DfE 16 to 18 Results", "https://explore-education-statistics.service.gov.uk/find-statistics/a-level-and-other-16-to-18-results"], ["DfE Destinations", "https://explore-education-statistics.service.gov.uk/find-statistics/16-18-destination-measures"]] },
      { data: "School admissions rules & the usual 11+ timetable", used: [["/grammar-schools", "Grammar Schools"], ["/grammar-schools/admissions-route-finder", "Admissions Route Finder"]], cycle: "Current code", src: [["School Admissions Code", "https://www.gov.uk/government/publications/school-admissions-code--2"]] },
      { data: "GCSE & A level choices: compulsory subjects, grades, entry requirements & what comes after", used: [["https://my.lurnable.app/guides/choosing-your-gcse-options", "GCSE Options Guide"], ["https://my.lurnable.app/guides/choosing-your-a-levels", "A Level Choices Guide"], ["https://my.lurnable.app/guides/your-options-after-a-levels", "Options After A Levels Guide"]], cycle: "Current", src: [["National Curriculum", "https://www.gov.uk/national-curriculum/key-stage-3-and-4"], ["Academies", "https://www.gov.uk/types-of-school/academies"], ["GCSE Factsheet", "https://assets.publishing.service.gov.uk/media/5cd2ea00e5274a3fd33baa6f/GCSE_factsheet_for_parents__final_.pdf"], ["Skills for Careers: A Levels", "https://www.skillsforcareers.education.gov.uk/pages/training-choice/a-levels"], ["Informed Choices", "https://www.informedchoices.ac.uk/qualifications"], ["Become an Apprentice", "https://www.gov.uk/become-apprentice"], ["Skills for Careers: HTQs", "https://www.skillsforcareers.education.gov.uk/pages/training-choice/htq-higher-technical-qualification"]] },
      { data: "Post-16 pathways: A Levels, T Levels, V Levels, apprenticeships & the IB", used: [["/post-16", "Post-16 Choices"]], cycle: "2026-27 onwards", src: [["DfE Implementation Plan", "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan"], ["Apprenticeships", "https://www.gov.uk/apply-apprenticeship"], ["IB Diploma", "https://www.ibo.org/programmes/diploma-programme/"]] },
    ],
    note: "Lurnable does not rank schools. Past results give context; they don't predict an offer. Always confirm dates and entry rules with the school or council.",
  },
  {
    id: "s5",
    title: "Entrance Exams, CUET & IIMs",
    intro: "Behind the entrance exam directory, CUET lists, the IIT predictor and the IIM Observatory.",
    rows: [
      { data: "Exam directory & 2027-cycle dates", used: [["/entrance-exams", "Entrance Exams"]], cycle: "2027", src: "Each exam's official website" },
      { data: "JoSAA closing ranks (IITs, open, gender-neutral, final round)", used: [["/iit-predictor", "IIT Predictor"]], cycle: "2026 round 5", src: [["JoSAA", "https://josaa.admissions.nic.in/applicant/SeatAllotmentResult/CurrentORCR.aspx"]] },
      { data: "CUET (UG) participating universities & programme mappings", used: [["/cuet", "CUET Hub"], ["/cuet/universities", "CUET Universities"], ["/cuet/check-eligibility", "CUET Eligibility Checker"]], cycle: "2026-27", src: [["NTA CUET (UG)", "https://cuet.nta.nic.in"]] },
      { data: "IIM undergraduate programmes, tests & 2027 dates", used: [["/iim-observatory", "IIM Observatory"], ["/iim-observatory/admissions-radar", "IIM Admissions Radar"]], cycle: "2027 entry", src: [["IIM Indore", "https://www.iimidr.ac.in"], ["IIM Rohtak", "https://www.iimrohtak.ac.in"], ["IIM Bangalore", "https://www.iimb.ac.in"], ["IIM Kozhikode", "https://iimk.ac.in"], ["IIM Ranchi", "https://iimranchi.ac.in"], ["IIM Jammu", "https://www.iimj.ac.in"], ["IIM Shillong", "https://www.iimshillong.ac.in"], ["IIM Amritsar", "https://iimamritsar.ac.in"], ["IIM Bodh Gaya", "https://iimbg.ac.in"]] },
      { data: "IIM published minimum CAT percentiles (7 IIMs)", used: [["/iim-predictor", "Possible IIM Routes"]], cycle: "2026-28 batch", src: "Each IIM's admission policy" },
    ],
    note: "Rules change each cycle. Always confirm with the exam body or institute before you apply.",
  },
  {
    id: "s6",
    title: "Lurnable's Own Models",
    intro: "Some tools run on Lurnable's own models and estimates rather than an official dataset. They guide a decision; they are not official figures.",
    rows: [
      { data: "Career Type Model (six questions, nine types)", used: [["/career-draft", "Career Draft"]], cycle: "Current", src: "Lurnable" },
      { data: "Common routes into each ambition, summarised by Lurnable advisors", used: [["/ambition-engine", "Ambition Engine"]], cycle: "Current", src: "Lurnable advisors" },
      { data: "Graduate Pathways Model", used: [["/after-graduation", "After Graduation"]], cycle: "Current", src: "Lurnable" },
      { data: "Pathways Model after GCSEs", used: [["/post-gcse", "Post-GCSE Pathways"]], cycle: "Current", src: "Lurnable, with GOV.UK (see Free Tools)" },
      { data: "Subject-to-degree map, based on common university entry requirements", used: [["/subject-builder", "Subject Builder"]], cycle: "Current", src: "Lurnable" },
      { data: "IIT & international routes guidance", used: [["/iit-vs-world", "IIT vs the World"]], cycle: "Current", src: "Lurnable advisors" },
      { data: "University XI list", used: [["/university-xi", "University XI"]], cycle: "Current", src: "Curated by Lurnable" },
      { data: "UK, US & Indian grade equivalents used in admissions", used: [["/gpa-converter", "GPA Converter"]], cycle: "Current", src: "Lurnable, from common admissions practice" },
      { data: "Typical student living costs by city", used: [["/cost-of-living", "Cost of Living Calculator"]], cycle: "Dec 2026 estimate", src: "Lurnable estimate" },
      { data: "Freedom Number: compound growth & a fixed yearly withdrawal rate", used: [["/freedom-number", "Freedom Number"]], cycle: "Illustration", src: "Lurnable illustration" },
      { data: "Degree pay-back: your own figures, assuming you save 30% of your salary", used: [["/india-roi", "India ROI"]], cycle: "Your figures", src: "Lurnable illustration" },
    ],
  },
];

export const OFFICIAL_SOURCE_COUNT = new Set(
  SOURCE_SECTIONS.flatMap((s) => s.rows.flatMap((r) => (Array.isArray(r.src) ? r.src.map((l) => l[1]) : [])))
).size;
