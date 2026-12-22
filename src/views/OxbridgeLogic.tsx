// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = { uni: (p && p.uni === 'cambridge') ? 'cambridge' : 'oxford', ox: 'Medicine', cam: 'Medicine', grades: '' }; }
renderVals() {
const D = {"cam": {"Medicine": [["Christ's", 122, 15, 0], ["Churchill", 47, 11, 0], ["Clare", 46, 12, 0], ["Corpus Christi", 40, 7, 0], ["Downing", 70, 18, 0], ["Emmanuel", 89, 15, 0], ["Fitzwilliam", 48, 10, 0], ["Girton", 37, 11, 0], ["Gonville and Caius", 165, 25, 0], ["Homerton", 34, 10, 0], ["Jesus", 53, 13, 0], ["King's", 49, 8, 0], ["Lucy Cavendish", 40, 10, 0], ["Magdalene", 41, 9, 0], ["Murray Edwards", 43, 10, 1], ["Newnham", 40, 9, 1], ["Pembroke", 61, 8, 0], ["Peterhouse", 32, 8, 0], ["Queens'", 48, 11, 0], ["Robinson", 39, 11, 0], ["Selwyn", 37, 10, 0], ["Sidney Sussex", 41, 9, 0], ["St Catharine's", 64, 12, 0], ["St Edmund's", 30, 4, 0], ["St John's", 80, 18, 0], ["Trinity", 68, 11, 0], ["Trinity Hall", 37, 8, 0], ["Wolfson", 29, 4, 0]], "Law": [["Christ's", 54, 10, 0], ["Churchill", 28, 8, 0], ["Clare", 82, 10, 0], ["Corpus Christi", 67, 9, 0], ["Downing", 149, 15, 0], ["Emmanuel", 41, 5, 0], ["Fitzwilliam", 35, 7, 0], ["Girton", 49, 11, 0], ["Gonville and Caius", 118, 16, 0], ["Homerton", 53, 13, 0], ["Hughes Hall", 67, 11, 0], ["Jesus", 74, 9, 0], ["King's", 51, 5, 0], ["Lucy Cavendish", 59, 14, 0], ["Magdalene", 44, 10, 0], ["Murray Edwards", 29, 10, 1], ["Newnham", 49, 8, 1], ["Pembroke", 47, 10, 0], ["Peterhouse", 43, 7, 0], ["Queens'", 60, 10, 0], ["Robinson", 33, 8, 0], ["Selwyn", 61, 9, 0], ["Sidney Sussex", 28, 10, 0], ["St Catharine's", 55, 9, 0], ["St Edmund's", 45, 10, 0], ["St John's", 74, 11, 0], ["Trinity", 79, 15, 0], ["Trinity Hall", 46, 10, 0], ["Wolfson", 34, 11, 0]], "Computer Science": [["Christ's", 54, 6, 0], ["Churchill", 198, 21, 0], ["Clare", 64, 5, 0], ["Corpus Christi", 41, 4, 0], ["Downing", 58, 4, 0], ["Emmanuel", 64, 3, 0], ["Fitzwilliam", 86, 6, 0], ["Girton", 45, 4, 0], ["Gonville and Caius", 79, 6, 0], ["Homerton", 68, 7, 0], ["Hughes Hall", 5, 1, 0], ["Jesus", 92, 7, 0], ["King's", 93, 8, 0], ["Lucy Cavendish", 49, 7, 0], ["Magdalene", 40, 4, 0], ["Murray Edwards", 47, 5, 1], ["Newnham", 19, 2, 1], ["Pembroke", 53, 5, 0], ["Peterhouse", 26, 2, 0], ["Queens'", 95, 9, 0], ["Robinson", 76, 7, 0], ["Selwyn", 33, 2, 0], ["Sidney Sussex", 41, 4, 0], ["St Catharine's", 34, 2, 0], ["St Edmund's", 8, 1, 0], ["St John's", 110, 7, 0], ["Trinity", 111, 18, 0], ["Trinity Hall", 44, 4, 0], ["Wolfson", 6, 2, 0]], "Economics": [["Christ's", 60, 7, 0], ["Churchill", 37, 6, 0], ["Clare", 93, 10, 0], ["Corpus Christi", 38, 4, 0], ["Downing", 71, 5, 0], ["Emmanuel", 53, 5, 0], ["Fitzwilliam", 64, 8, 0], ["Girton", 75, 10, 0], ["Gonville and Caius", 66, 9, 0], ["Homerton", 97, 9, 0], ["Hughes Hall", 11, 6, 0], ["Jesus", 65, 5, 0], ["King's", 115, 9, 0], ["Lucy Cavendish", 64, 12, 0], ["Magdalene", 27, 3, 0], ["Murray Edwards", 52, 8, 1], ["Pembroke", 34, 3, 0], ["Peterhouse", 26, 3, 0], ["Queens'", 55, 6, 0], ["Robinson", 44, 4, 0], ["Selwyn", 76, 8, 0], ["Sidney Sussex", 49, 5, 0], ["St Catharine's", 73, 9, 0], ["St Edmund's", 12, 6, 0], ["St John's", 111, 12, 0], ["Trinity", 109, 16, 0], ["Trinity Hall", 70, 7, 0]], "Engineering": [["Christ's", 103, 12, 0], ["Churchill", 167, 22, 0], ["Clare", 88, 10, 0], ["Corpus Christi", 80, 8, 0], ["Downing", 135, 13, 0], ["Emmanuel", 159, 17, 0], ["Fitzwilliam", 137, 18, 0], ["Girton", 112, 16, 0], ["Gonville and Caius", 119, 16, 0], ["Homerton", 206, 19, 0], ["Hughes Hall", 6, 2, 0], ["Jesus", 147, 13, 0], ["King's", 96, 9, 0], ["Lucy Cavendish", 85, 14, 0], ["Magdalene", 98, 14, 0], ["Murray Edwards", 48, 8, 1], ["Newnham", 85, 10, 1], ["Pembroke", 181, 18, 0], ["Peterhouse", 102, 17, 0], ["Queens'", 159, 21, 0], ["Robinson", 100, 14, 0], ["Selwyn", 90, 9, 0], ["Sidney Sussex", 97, 14, 0], ["St Catharine's", 96, 12, 0], ["St Edmund's", 8, 8, 0], ["St John's", 219, 17, 0], ["Trinity", 252, 29, 0], ["Trinity Hall", 80, 8, 0], ["Wolfson", 8, 4, 0]], "Natural Sciences": [["Christ's", 112, 31, 0], ["Churchill", 128, 42, 0], ["Clare", 123, 27, 0], ["Corpus Christi", 65, 20, 0], ["Downing", 104, 21, 0], ["Emmanuel", 155, 28, 0], ["Fitzwilliam", 118, 27, 0], ["Girton", 79, 24, 0], ["Gonville and Caius", 109, 24, 0], ["Homerton", 105, 33, 0], ["Hughes Hall", 5, 4, 0], ["Jesus", 117, 27, 0], ["King's", 62, 14, 0], ["Lucy Cavendish", 77, 25, 0], ["Magdalene", 88, 19, 0], ["Murray Edwards", 66, 18, 1], ["Newnham", 83, 20, 1], ["Pembroke", 118, 30, 0], ["Peterhouse", 77, 15, 0], ["Queens'", 88, 26, 0], ["Robinson", 81, 24, 0], ["Selwyn", 86, 22, 0], ["Sidney Sussex", 68, 19, 0], ["St Catharine's", 141, 33, 0], ["St Edmund's", 6, 9, 0], ["St John's", 125, 29, 0], ["Trinity", 171, 37, 0], ["Trinity Hall", 81, 22, 0], ["Wolfson", 6, 2, 0]]}, "camAll": [["Anglo-Saxon, Norse, & Celtic", 54, 32], ["Archaeology", 84, 40], ["Architecture", 562, 93], ["Asian & Middle Eastern Studies", 89, 52], ["Classics", 107, 61], ["Classics (4 Years)", 84, 56], ["Design", 148, 36], ["Economics", 1647, 195], ["Education", 155, 54], ["English", 652, 241], ["Geography", 379, 139], ["History", 631, 241], ["History & Modern Languages", 118, 50], ["History & Politics", 332, 68], ["History of Art", 141, 41], ["Human, Social, & Political Sciences", 1230, 236], ["Land Economy", 661, 112], ["Law", 1654, 291], ["Linguistics", 126, 52], ["Modern & Medieval Languages", 265, 164], ["Music", 143, 89], ["Philosophy", 223, 71], ["Theology, Religion & Philosophy of Religion", 155, 72], ["Chemical Engineering & Biotechnology", 541, 92], ["Computer Science", 1739, 163], ["Engineering", 3263, 392], ["Mathematics", 2032, 555], ["Medicine", 1530, 307], ["Medicine Graduate Course", 172, 35], ["Natural Sciences", 2644, 672], ["Psychological & Behavioural Sciences", 611, 111], ["Veterinary Medicine", 341, 80]], "camOffer": {"Medicine": ["A*A*A", "medicine"], "Law": ["A*AA", "law"], "Computer Science": ["A*A*A", "computer-science"], "Economics": ["A*A*A", "economics"], "Engineering": ["A*A*A", "engineering"], "Natural Sciences": ["A*A*A", "natural-sciences"]}, "ox": [["Biology", 46, 15, 112, "A*AA", "biology"], ["Chemistry", 63, 17, 180, "A*A*A", "chemistry"], ["Computer Science", 21, 7, 55, "A*AA", "computer-science"], ["Economics & Management", 18, 5, 82, "A*AA", "economics-and-management"], ["Engineering Science", 37, 15, 174, "A*A*A", "engineering-science"], ["Geography", 75, 22, 76, "A*AA", "geography"], ["History", 74, 23, 215, "AAA", "history"], ["Law", 31, 10, 187, "AAA", "law-jurisprudence"], ["Mathematics", 32, 9, 183, "A*A*A", "mathematics"], ["Medicine", 29, 11, 155, "A*AA", "medicine"], ["Philosophy, Politics & Economics (PPE)", 38, 12, 227, "AAA", "philosophy-politics-and-economics"], ["Physics", 31, 11, 173, "A*AA", "physics"]]};
const CHECKED = '22 Dec 2026';
const st = this.state;
const isOx = st.uni === 'oxford';
const pill = (on) => on ? 'border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:12px;padding:10px 16px;font:800 15px Figtree,sans-serif;cursor:pointer;flex:1' : 'border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:12px;padding:10px 16px;font:700 15px Figtree,sans-serif;cursor:pointer;flex:1';
const unis = [['oxford','Oxford'],['cambridge','Cambridge']].map(([k,l]) => ({ label: l, style: pill(st.uni === k), pick: () => this.setState({ uni: k }) }));
const oxOptions = D.ox.map(r => ({ v: r[0], l: r[0] }));
const camOptions = D.camAll.map(r => ({ v: r[0], l: r[0] + (D.cam[r[0]] ? ' ★' : '') }));
const gradeOptions = [['', 'Not Sure Yet'], ['A*A*A*', 'A*A*A*'], ['A*A*A', 'A*A*A'], ['A*AA', 'A*AA'], ['AAA', 'AAA'], ['AAB', 'AAB'], ['ABB', 'ABB or Lower']].map(([v,l]) => ({ v, l }));
const score = (g) => { const m = String(g).match(/A\*|A|B|C/g) || []; return m.slice(0,3).reduce((n, x) => n + (x === 'A*' ? 3 : x === 'A' ? 2 : x === 'B' ? 1 : 0), 0); };
const pct = (a, b) => (Math.round(1000 * b / a) / 10).toFixed(1) + '%';
let snap, col, offer = '';
if (isOx) {
  const r = D.ox.find(x => x[0] === st.ox) || D.ox[0];
  offer = r[4];
  snap = { title: r[0] + ' at Oxford', offer: r[4],
    stats: [{ value: r[2] + '%', label: 'Successful', note: 'Share of Applicants Offered a Place' }, { value: r[1] + '%', label: 'Interviewed', note: 'Share of Applicants Shortlisted' }, { value: String(r[3]), label: 'Students a Year', note: 'Average Intake' }],
    source: 'Source: University of Oxford, Official Course Page (3-Year Average, 2023–25). Last Checked ' + CHECKED + '.',
    url: 'https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/' + r[5] };
  col = { title: 'Oxford Doesn\u2019t Publish Offers by College & Subject', hasTable: false,
    intro: 'Oxford Publishes Its Figures by Course and, Separately, by College, Not the Two Together. So We Don\u2019t Show a College Ranking for ' + r[0] + ', & We Don\u2019t Estimate One.',
    rows: [],
    notes: [
      { bg: '#eef0ff', title: 'Choosing a College', text: 'Pick a College That Offers Your Course &, Ideally, One Whose Size, Location & Accommodation Suit You. You Can Also Make an Open Application & Let Oxford Choose.' },
      { bg: '#effcd2', title: 'Shortlisted Applicants Are Shared', text: 'If You\u2019re Shortlisted, Other Colleges Can Interview You & Offer You a Place, So Your First Choice Isn\u2019t Your Only Chance.' },
      { bg: '#fef6e1', title: 'What Decides an Offer', text: 'Your Grades, Any Admissions Test, Written Work Where Required, Your Interview & Your School Reference, Looked at Together.' } ],
    links: [{ label: 'Oxford Admissions Statistics', href: 'https://www.ox.ac.uk/about/facts-and-figures/admissions-statistics/undergraduate-students' }, { label: r[0] + ' Course Page', href: snap.url }],
    source: 'Last Checked ' + CHECKED + '.' };
} else {
  const r = D.camAll.find(x => x[0] === st.cam) || D.camAll[0];
  const o = D.camOffer[r[0]];
  offer = o ? o[0] : '';
  snap = { title: r[0] + ' at Cambridge', offer: o ? o[0] : 'See the Course Page',
    stats: [{ value: pct(r[1], r[2]), label: 'Offer Rate', note: 'Offers ÷ Applications' }, { value: r[1].toLocaleString('en-GB'), label: 'Applications', note: '2025 Cycle' }, { value: String(r[2]), label: 'Offers', note: '2025 Cycle' }],
    source: 'Source: University of Cambridge, Undergraduate Admissions Statistics, 2025 Cycle (Published May 2026)' + (o ? '. Minimum Offer From the Official Course Page' : '') + '. Last Checked ' + CHECKED + '.',
    url: o ? 'https://www.undergraduate.study.cam.ac.uk/courses/' + o[1] : 'https://www.undergraduate.study.cam.ac.uk/courses' };
  const rows = D.cam[r[0]];
  const base = { bg: '#eef0ff', title: 'Colleges Assess to the Same Standard', text: 'Strong Applicants Can Be Offered a Place by Another College Through the Winter Pool, So a College\u2019s Rate Is Not Your Chance There.' };
  const small = { bg: '#fef6e1', title: 'Small Numbers Swing', text: 'Where a College Had Few Applications for a Subject, One or Two Offers Change Its Rate a Lot. Treat Differences as a Rough Guide.' };
  if (rows) {
    const max = Math.max.apply(null, rows.map(x => x[2] / x[1]));
    const MATURE = ['Hughes Hall', "St Edmund's", 'Wolfson'];
    const list = rows.slice().sort((a, b) => ((a[1] < 20) - (b[1] < 20)) || ((b[2] / b[1]) - (a[2] / a[1]))).map(x => ({ name: x[0], tag: (x[3] ? ' · Women Only' : MATURE.indexOf(x[0]) >= 0 ? ' · Aged 21+ Only' : '') + (x[1] < 20 ? ' · Few Applications' : ''), apps: String(x[1]), offers: String(x[2]), rate: pct(x[1], x[2]),
      bar: 'display:block;height:100%;border-radius:99px;background:#4f46e5;width:' + Math.round(100 * (x[2] / x[1]) / max) + '%' }));
    col = { title: r[0] + ' at Each Cambridge College', hasTable: true,
      intro: 'Applications & Offers for ' + r[0] + ' at Each College in the 2025 Cycle, Highest Offer Rate First, With Colleges That Had Fewer Than 20 Applications Listed Last. The Course-Wide Rate Was ' + pct(r[1], r[2]) + '.',
      rows: list, notes: [base, small],
      links: [{ label: 'Cambridge Statistics Dashboard', href: 'https://www.undergraduate.study.cam.ac.uk/apply/before/application-statistics' }, { label: 'Cambridge Admissions Statistics 2025 (PDF)', href: 'https://www.undergraduate.study.cam.ac.uk/sites/default/files/2026-05/ug_admissions_statistics_2025_cycle.pdf' }],
      source: 'Source: University of Cambridge, Applications & Offers by College & Course, 2025 Cycle. College Figures Add Up to the Course Totals. Last Checked ' + CHECKED + '.' };
  } else {
    col = { title: 'College Figures for ' + r[0], hasTable: false,
      intro: 'Cambridge Publishes College-by-Course Figures in Its Statistics Dashboard. We Show Them Here for Subjects Marked ★; for ' + r[0] + ', Open the Dashboard Below.',
      rows: [], notes: [base, small],
      links: [{ label: 'Cambridge Statistics Dashboard', href: 'https://www.undergraduate.study.cam.ac.uk/apply/before/application-statistics' }],
      source: 'Last Checked ' + CHECKED + '.' };
  }
}
const B = {
  none: ['Add Your Grades', 'background:#f4f2fb;color:#4a4470'],
  Reach: ['Reach', 'background:#fdeceb;color:#b42318'],
  Possible: ['Possible', 'background:#fef6e1;color:#8a5a00'],
  Strong: ['Strong', 'background:#effcd2;color:#3d5a00'] };
let key = 'none', text = 'Choose Your Predicted Grades to See How They Compare With the Published Offer.';
if (st.grades && offer) {
  const g = score(st.grades), o = score(offer);
  const uni = isOx ? 'Oxford' : 'Cambridge';
  if (g < o) { key = 'Reach'; text = 'Your Predicted Grades Are Below the Published Offer of ' + offer + '. Check Whether a Contextual Offer Applies to You, & Keep a Strong Alternative on Your List.'; }
  else if (g === o) { key = 'Possible'; text = 'Your Predicted Grades Meet the Published Offer. At ' + uni + ', Admissions Tests, Written Work & Interviews Usually Decide Who Gets an Offer.'; }
  else { key = 'Strong'; text = 'Your Predicted Grades Are Above the Published Offer. That Helps, but Most Applicants Have Strong Grades Too, So Tests & Interviews Still Decide.'; }
  if (offer.indexOf('A*') >= 0) text += ' Check Which Subjects Need the A* Grades.';
} else if (st.grades && !offer) { text = 'We Don\u2019t Hold the Offer for This Subject Yet. See the Official Course Page.'; }
const band = { label: B[key][0], text, style: B[key][1] + ';font-size:13px;font-weight:800;border-radius:99px;padding:5px 12px' };
return { checked: CHECKED, unis, isOx, isCam: !isOx, oxOptions, camOptions, gradeOptions, oxSubject: st.ox, camSubject: st.cam, grades: st.grades,
  pickOx: (e) => this.setState({ ox: e.target.value }), pickCam: (e) => this.setState({ cam: e.target.value }), pickGrades: (e) => this.setState({ grades: e.target.value }),
  snap, col, band };
}
}
