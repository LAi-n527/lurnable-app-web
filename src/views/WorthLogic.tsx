// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = { subject: 'Computer Science', years: 3 }; }
renderVals() {
const D = [{"n": "Accounting", "m": 37700, "e": 87.5}, {"n": "Adult Nursing", "m": 35900, "e": 94.2}, {"n": "Aeronautical & Aerospace Engineering", "m": 43200, "e": 89.6}, {"n": "Anatomy, Physiology & Pathology", "m": 40600, "e": 91.1}, {"n": "Architecture", "m": 31100, "e": 86.7}, {"n": "Art", "m": 23800, "e": 82.0}, {"n": "Biology", "m": 34000, "e": 89.3}, {"n": "Biomedical Sciences", "m": 42500, "e": 90.4}, {"n": "Building", "m": 49000, "e": 88.8}, {"n": "Business Studies", "m": 34800, "e": 83.7}, {"n": "Chemical, Process & Energy Engineering", "m": 47600, "e": 89.3}, {"n": "Chemistry", "m": 38100, "e": 91.7}, {"n": "Civil Engineering", "m": 41400, "e": 88.3}, {"n": "Classics", "m": 33300, "e": 88.8}, {"n": "Computer Games & Animation", "m": 31100, "e": 81.9}, {"n": "Computer Science", "m": 41700, "e": 86.5}, {"n": "Creative Writing", "m": 25300, "e": 82.0}, {"n": "Dentistry", "m": 59900, "e": 94.2}, {"n": "Design Studies", "m": 28200, "e": 86.0}, {"n": "Drama", "m": 25600, "e": 88.7}, {"n": "Economics", "m": 51200, "e": 87.9}, {"n": "Education", "m": 26700, "e": 88.8}, {"n": "Electrical & Electronic Engineering", "m": 44600, "e": 89.4}, {"n": "English Literature", "m": 30400, "e": 88.1}, {"n": "Film & Photography", "m": 26400, "e": 84.7}, {"n": "Finance", "m": 40300, "e": 87.4}, {"n": "French Studies", "m": 35900, "e": 86.9}, {"n": "Geography (Human)", "m": 37000, "e": 90.9}, {"n": "Geography (Physical)", "m": 34800, "e": 91.5}, {"n": "History", "m": 33000, "e": 89.5}, {"n": "Journalism", "m": 29600, "e": 88.3}, {"n": "Law", "m": 33300, "e": 87.5}, {"n": "Management Studies", "m": 38100, "e": 85.7}, {"n": "Marketing", "m": 34800, "e": 86.8}, {"n": "Mathematics", "m": 43600, "e": 88.9}, {"n": "Mechanical Engineering", "m": 43600, "e": 89.5}, {"n": "Media Studies", "m": 27400, "e": 85.5}, {"n": "Medicine", "m": 56400, "e": 92.2}, {"n": "Mental Health Nursing", "m": 40300, "e": 92.3}, {"n": "Midwifery", "m": 37700, "e": 94.5}, {"n": "Music", "m": 25600, "e": 86.5}, {"n": "Pharmacy", "m": 43900, "e": 91.4}, {"n": "Philosophy", "m": 34000, "e": 86.4}, {"n": "Physics", "m": 43900, "e": 89.7}, {"n": "Physiotherapy", "m": 36600, "e": 93.2}, {"n": "Politics", "m": 37000, "e": 86.0}, {"n": "Psychology", "m": 29600, "e": 89.5}, {"n": "Social Work", "m": 32900, "e": 91.4}, {"n": "Sociology", "m": 29600, "e": 88.5}, {"n": "Software Engineering", "m": 44700, "e": 87.6}, {"n": "Sport & Exercise Sciences", "m": 30700, "e": 91.0}, {"n": "Statistics", "m": 48300, "e": 91.4}, {"n": "Teacher Training", "m": 34400, "e": 91.7}, {"n": "Veterinary Medicine", "m": 45400, "e": 95.4}, {"n": "Zoology", "m": 25600, "e": 90.4}];
const ALL = 33300, FEE = 9790, THRESH = 25000, CHECKED = '22 Dec 2026';
const st = this.state;
const r = D.find(x => x.n === st.subject) || D[0];
const gbp = (n) => '£' + Math.round(n).toLocaleString('en-GB');
const on = 'flex:1;border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:12px;padding:10px 0;font:800 15px Figtree,sans-serif;cursor:pointer';
const off = 'flex:1;border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:12px;padding:10px 0;font:700 15px Figtree,sans-serif;cursor:pointer';
const lengths = [3,4,5,6].map(y => ({ label: y + ' Years', style: st.years === y ? on : off, pick: () => this.setState({ years: y }) }));
const repay = Math.max(0, (r.m - THRESH) * 0.09 / 12);
const max = Math.max(r.m, ALL);
const bar = (v, c) => 'display:block;height:100%;border-radius:99px;background:' + c + ';width:' + Math.round(100 * v / max) + '%';
const s = { title: r.n,
  stats: [
    { value: gbp(r.m), label: 'Typical Earnings', note: '5 Years After Graduating' },
    { value: r.e.toFixed(0) + '%', label: 'In Work or Study', note: '5 Years After Graduating' },
    { value: gbp(FEE * st.years), label: 'Tuition Fees', note: st.years + ' Years at ' + gbp(FEE) },
    { value: gbp(repay) + '/mo', label: 'Loan Repayment', note: 'At Typical Earnings' } ],
  bars: [ { label: r.n, value: gbp(r.m), bar: bar(r.m, '#4f46e5') }, { label: 'All Subjects', value: gbp(ALL), bar: bar(ALL, '#c9c3ec') } ] };
return { checked: CHECKED, options: D.map(x => ({ v: x.n, l: x.n })), subject: st.subject, lengths, s,
  pickSubject: (e) => this.setState({ subject: e.target.value }),
  source: 'Sources: Department for Education, Graduate Labour Market Outcomes (2023–24 Tax Year); GOV.UK Student Finance 2026–27 & Loan Repayment. Checked ' + CHECKED + '.' };
}
}
