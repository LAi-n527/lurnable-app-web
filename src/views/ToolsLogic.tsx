// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = { cat: 'all', q: '' }; }
renderVals() {
const G = [
 { k: 'careers', title: 'Subjects & Careers', bg: '#eef0ff', ink: '#4f46e5', next: 'Lurnable Atlas, Then UCP', nextHref: '/career-assessments', items: [
  ["Which Career Type Am I?", 'Career Draft', '/career-draft'],
  ['How Do I Get There?', 'Ambition Engine', '/ambition-engine'],
  ['Which Subjects Should I Take?', 'Subject Builder', '/subject-builder'],
  ['What Comes After GCSEs?', 'Post-GCSE Pathways Quiz', '/post-gcse'],
  ['What Should I Do After University?', 'After Graduation Quiz', '/after-graduation'] ] },
 { k: 'india', title: 'Streams, Courses & Entrance Exams in India', bg: '#fff1e8', ink: '#c2410c', next: 'UEP', nextHref: '/uep', items: [
  ['Which Stream Should I Choose After 10th?', 'Choosing Your Stream After 10th', 'https://my.lurnable.app/guides/choosing-your-stream-after-10th'],
  ['Which Course After 12th?', 'Choosing a Course After 12th', 'https://my.lurnable.app/guides/choosing-a-course-after-12th'],
  ['Which IIT Could I Get?', 'IIT Predictor', '/iit-predictor'],
  ['Which IIMs Does My CAT Score Clear?', 'IIM Predictor', '/iim-predictor'],
  ['How Do IIM Undergraduate Routes Compare?', 'IIM Observatory', '/iim-observatory'],
  ['Which Courses Can I Reach Through CUET?', 'CUET Hub', '/cuet'],
  ['Is My Indian Degree Worth the Cost?', 'India Career ROI', '/india-roi'],
  ['How Does IIT Compare With the World?', 'IIT vs The World', '/iit-vs-world'],
  ['Which Entrance Exams Should I Know About?', 'Entrance Exams Guide', '/entrance-exams'] ] },
 { k: 'unis', title: 'Universities & Courses', bg: '#fdeceb', ink: '#b42318', next: 'UEP', nextHref: '/uep', items: [
  ['Which Admission Calculator Do I Need?', 'Admission Chances Guide', '/admission-calculator'],
  ['Which UK Universities Should I Look At?', 'UK Universities', '/uk-universities'],
  ['Which Uni Is My Number One?', 'University XI', '/university-xi'],
  ['Which Uni Wins Head-to-Head?', 'Compare Universities', '/compare'],
  ['How Do I Compare for LSE?', 'LSE Calculator', '/lse-calculator'],
  ['How Do I Compare for Imperial?', 'Imperial Calculator', '/imperial-calculator'],
  ['How Do I Compare for the Ivy League?', 'Ivy League Calculator', '/ivy-calculator'],
  ['How Many UCAS Points Do I Have?', 'UCAS Points Calculator', '/ucas-points-calculator'],
  ['What Is My GPA in UK Grades?', 'GPA Converter', '/gpa-converter'] ] },
 { k: 'oxbridge', title: 'Oxford & Cambridge', bg: '#f4f2fb', ink: '#1e174d', next: 'UEP', nextHref: '/uep', items: [
  ['Which Oxford College Suits Me?', 'Oxford College Selector', '/oxford-college-selector'],
  ['Which Cambridge College Suits Me?', 'Cambridge College Selector', '/cambridge-college-selector'],
  ['How Do I Compare for Oxford?', 'Oxford Calculator', '/oxford-calculator'],
  ['How Do I Compare for Cambridge?', 'Cambridge Calculator', '/cambridge-calculator'],
  ['Which Colleges Made the Most Offers in My Subject?', 'College Explorer by Subject', '/oxbridge-college-explorer'],
  ['How Competitive Is Each College, by Subject?', 'Oxbridge Observatory', '/oxbridge-observatory'],
  ['What Is Each Oxford College Really Like?', 'Oxford Colleges & Norrington Table', '/colleges/oxford'],
  ['What Is Each Cambridge College Really Like?', 'Cambridge Colleges', '/colleges/cambridge'] ] },
 { k: 'medicine', title: 'Medicine', bg: '#effcd2', ink: '#3d5a00', next: 'UEP', nextHref: '/uep', items: [
  ['How Does My UCAT Compare? Plan My Medicine Application', 'Medicine Application Planner', '/medicine-chances'],
  ['Which Medical Schools Use the UCAT, & How?', 'UCAT Guide', '/ucat'],
  ['What Does Each Medical School Look For?', 'Medical Schools Guide', '/medical-schools'],
  ['What About Medicine at Oxford or Cambridge?', 'Oxbridge Medicine Guide', '/oxbridge-medicine'] ] },
 { k: 'abroad', title: 'Study Abroad', bg: '#e6f6f3', ink: '#0f766e', next: 'UEP', nextHref: '/uep', items: [
  ['Where Should I Study? Find My Best-Fit Country', 'Country Map', '/where-to-study'],
  ['How Much Will I Spend on Living?', 'Cost of Living', '/cost-of-living'] ] },
 { k: 'money', title: 'Money', bg: '#fef6e1', ink: '#8a5a00', next: 'Linkuble Scholarships', nextHref: 'https://linkuble.com', items: [
  ['What Will University Really Cost?', 'Student Finance', '/student-finance-calculator'],
  ['Is My Degree Worth It? Earnings by Subject', 'University ROI', '/university-roi'],
  ["What's My Freedom Number?", 'Freedom Number', '/freedom-number'],
  ['Should I Take a Gap Year?', 'Gap Year Planner', '/gap-year-planner'] ] }
];
const C = [['all', 'All Tools']].concat(G.map(g => [g.k, g.title]));
const chips = C.map(([k,l]) => ({ label: l, pick: () => this.setState({ cat: k }), style: this.state.cat === k ? 'border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:99px;padding:8px 14px;font:800 14px Figtree,sans-serif;cursor:pointer' : 'border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:99px;padding:8px 14px;font:700 14px Figtree,sans-serif;cursor:pointer' }));
const q = (this.state.q || '').trim().toLowerCase();
const groups = G.filter(g => this.state.cat === 'all' || this.state.cat === g.k).map(g => {
  const items = g.items.map(([qq, name, href]) => ({ q: qq, name, href })).filter(t => !q || (t.q + ' ' + t.name + ' ' + g.title).toLowerCase().includes(q));
  const ext = g.nextHref.indexOf('http') === 0;
  return Object.assign({}, g, { target: ext ? '_blank' : undefined, rel: ext ? 'noopener noreferrer' : undefined, items, count: items.length + (items.length === 1 ? ' Tool' : ' Tools') });
}).filter(g => g.items.length);
const total = G.reduce((n, g) => n + g.items.length, 0);
return { chips, groups, total, q: this.state.q, empty: groups.length === 0,
  onSearch: (e) => this.setState({ q: e.target.value, cat: 'all' }),
  goTools: () => { const el = document.getElementById('tools'); if (el) el.scrollIntoView({ behavior: 'smooth' }); } };
}
}
