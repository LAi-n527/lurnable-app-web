// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"course": "Medicine", "qual": "al", "grades": "8", "ib": "7", "gcse": "top", "test": "none"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "course", "type": "select", "label": "Course", "opts": [["Biology", "Biology"], ["Chemistry", "Chemistry"], ["Computer Science", "Computer Science"], ["Economics & Management", "Economics & Management"], ["Engineering Science", "Engineering Science"], ["Geography", "Geography"], ["History", "History"], ["Law", "Law"], ["Mathematics", "Mathematics"], ["Medicine", "Medicine"], ["Philosophy, Politics & Economics (PPE)", "Philosophy, Politics & Economics (PPE)"], ["Physics", "Physics"]]}, {"k": "qual", "type": "chips", "label": "Qualification", "opts": [["al", "A-Levels"], ["ib", "IB"]]}, {"k": "grades", "type": "select", "label": "Predicted A-Level Grades", "opts": [["9", "A*A*A*"], ["8", "A*A*A"], ["7", "A*AA"], ["6", "AAA"], ["5", "AAB"], ["4", "ABB"], ["3", "BBB or Lower"]], "when": ["qual", ["al"]]}, {"k": "ib", "type": "select", "label": "Predicted IB Points", "opts": [["9", "44\u201345"], ["8", "42\u201343"], ["7", "40\u201341"], ["6", "38\u201339"], ["4", "Below 38"]], "when": ["qual", ["ib"]]}, {"k": "gcse", "type": "chips", "label": "GCSEs", "opts": [["top", "Mostly 8\u20139"], ["mid", "Mostly 7s"], ["low", "6 or Below"]]}, {"k": "test", "type": "chips", "label": "Admissions Test (If Your Course Has One)", "opts": [["strong", "Well Above Average"], ["ok", "Around Average"], ["weak", "Below Average"], ["none", "Not Taken Yet"]]}];
const on = 'border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:12px;padding:10px 14px;font:800 14px Figtree,sans-serif;cursor:pointer';
const off = 'border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:12px;padding:10px 14px;font:700 14px Figtree,sans-serif;cursor:pointer';
const gbp = (n) => '£' + Math.round(n).toLocaleString('en-GB');
const pct = (n, d) => (n).toFixed(d == null ? 0 : d) + '%';
const barStyle = (v, max, c) => 'display:block;height:100%;border-radius:99px;background:' + (c || '#4f46e5') + ';width:' + Math.max(2, Math.round(100 * v / (max || 1))) + '%';
const BANDS = { Strong: 'background:#effcd2;color:#3d5a00', Possible: 'background:#fef6e1;color:#8a5a00', Reach: 'background:#fdeceb;color:#b42318' };
const bandStyle = (b) => (BANDS[b] || 'background:#eef0ff;color:#4f46e5') + ';border-radius:99px;padding:6px 12px;font:800 13px Figtree,sans-serif';
const out = { checked: CHECKED };
F.forEach(f => {
  const k = f.k;
  if (f.when) out['show_' + k] = f.when[1].indexOf(st[f.when[0]]) >= 0;
  if (f.type === 'select') { out['opts_' + k] = f.opts.filter(o => !f.filterBy || o[2] === st[f.filterBy]).map(o => ({ v: String(o[0]), l: o[1] })); out['val_' + k] = String(st[k]); out['ch_' + k] = (e) => this.setState({ [k]: f.num ? Number(e.target.value) : e.target.value }); }
  if (f.type === 'chips') out['chips_' + k] = f.opts.map(o => ({ label: o[1], style: st[k] === o[0] ? on : off, pick: () => this.setState({ [k]: o[0] }) }));
  if (f.type === 'quiz') { const A = st[k] || []; const N = f.qs.length; const done = A.length >= N; const q = f.qs[Math.min(A.length, N - 1)];
    out['quiz_' + k] = { n: Math.min(A.length + 1, N), total: N, asking: !done, done, title: q.t, canBack: A.length > 0,
      bar: 'display:block;height:100%;border-radius:99px;background:#4f46e5;width:' + Math.round(100 * A.length / N) + '%',
      back: () => this.setState({ [k]: A.slice(0, -1) }), restart: () => this.setState({ [k]: [] }),
      opts: q.opts.map(o => ({ label: o[1], desc: o[2] || '', pick: () => this.setState({ [k]: A.concat([o[0]]) }) })) }; }
  if (f.type === 'number') { out['val_' + k] = st[k] === '' || st[k] == null ? '' : String(st[k]); out['ch_' + k] = (e) => this.setState({ [k]: e.target.value === '' ? '' : Number(e.target.value) }); }
});
const H = { gbp, pct, barStyle, bandStyle };
const s = (function (st, H) {
const C = [{"n": "Biology", "r": 15, "rs": "15%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*AA", "t": "", "p": 7}, {"n": "Chemistry", "r": 17, "rs": "17%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*A*A", "t": "", "p": 8}, {"n": "Computer Science", "r": 7, "rs": "7%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*AA", "t": "TMUA", "p": 7}, {"n": "Economics & Management", "r": 5, "rs": "5%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*AA", "t": "TARA", "p": 7}, {"n": "Engineering Science", "r": 15, "rs": "15%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*A*A", "t": "ESAT", "p": 8}, {"n": "Geography", "r": 22, "rs": "22%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*AA", "t": "", "p": 7}, {"n": "History", "r": 23, "rs": "23%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "AAA", "t": "", "p": 6}, {"n": "Law", "r": 10, "rs": "10%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "AAA", "t": "LNAT", "p": 6}, {"n": "Mathematics", "r": 9, "rs": "9%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*A*A", "t": "TMUA", "p": 8}, {"n": "Medicine", "r": 11, "rs": "11%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*AA", "t": "UCAT", "p": 7}, {"n": "Philosophy, Politics & Economics (PPE)", "r": 12, "rs": "12%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "AAA", "t": "TARA", "p": 6}, {"n": "Physics", "r": 11, "rs": "11%", "rl": "Success Rate", "rn": "3-Year Average, Oxford", "o": "A*AA", "t": "ESAT", "p": 7}];
const c = C.find(x => x.n === st.course) || C[0];
const mine = Number(st.qual === 'ib' ? st.ib : st.grades);
const diff = mine - c.p;
const R = [];
let sc = 0;
if (diff >= 1) { sc += 1; R.push({ a: 'Predicted Grades', n: 'Above the Typical Offer of ' + c.o, band: 'Strong', b: 'Above' }); }
else if (diff === 0) { R.push({ a: 'Predicted Grades', n: 'Meets the Typical Offer of ' + c.o, band: 'Possible', b: 'Meets' }); }
else { sc -= (diff <= -2 ? 3 : 2); R.push({ a: 'Predicted Grades', n: 'Below the Typical Offer of ' + c.o, band: 'Reach', b: 'Below' }); }
const G = { top: [1, 'Strong', 'Mostly 8–9'], mid: [0, 'Possible', 'Mostly 7s'], low: [-1, 'Reach', 'Mostly 6 or Below'] }[st.gcse];
sc += G[0]; R.push({ a: 'GCSEs', n: G[2], band: G[1] });
if (c.t) { const T = { strong: [1, 'Strong', 'Well Above Average'], ok: [0, 'Possible', 'Around Average'], weak: [-1, 'Reach', 'Below Average'], none: [0, 'Possible', 'Not Taken Yet'] }[st.test];
  sc += T[0]; R.push({ a: c.t + ' Score', n: T[2], band: T[1] }); }
else R.push({ a: 'Admissions Test', n: 'None for This Course', b: '—' });
if (c.r < 15) { sc -= 1; R.push({ a: 'Competition', n: 'Fewer Than 15 in 100 Applicants Succeed', band: 'Reach' }); }
const band = sc >= 2 ? 'Strong' : sc >= 0 ? 'Possible' : 'Reach';
const lead = { Strong: 'Your Profile Matches Successful Applicants. Even So, Many Strong Applicants Miss Out.', Possible: 'You’re in Range. Your Personal Statement, Reference & Any Test or Interview Will Decide It.', Reach: 'Worth a Try if You Love the Course, but Balance It With Safer Choices.' }[band];
return { title: c.n, band, lead,
 stats: [ { value: c.rs, label: c.rl, note: c.rn }, { value: c.o, label: 'Typical Offer', note: c.on || 'A-Levels' }, { value: c.t || 'None', label: 'Admissions Test', note: c.t ? '2027 Entry' : 'Check for College or Department Tasks' }, { value: band, label: 'Your Band', note: 'Reach · Possible · Strong' } ],
 rows: R, listTitle: 'Your Next Steps', list: ["Check Your Course Page for the Latest Requirements.", "Book Your Admissions Test Early, If Your Course Has One.", "Compare Colleges With the College Explorer."] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "University of Oxford Course Pages (3-Year Averages) & Admissions Tests for 2027 Entry." + ' Checked ' + CHECKED + '.';
return out;
}
}
