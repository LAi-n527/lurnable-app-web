// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"ucat": 2050, "sjt": "2", "show": "now"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "ucat", "type": "number", "label": "UCAT Cognitive Total (900\u20132700)", "ph": "e.g. 2050"}, {"k": "sjt", "type": "chips", "label": "SJT Band", "opts": [["1", "Band 1"], ["2", "Band 2"], ["3", "Band 3"], ["4", "Band 4"]]}, {"k": "show", "type": "chips", "label": "Show", "opts": [["now", "2027 Published Minimums"], ["past", "Past Thresholds (2026 Entry)"]]}];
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
  if (f.type === 'quiz') { const QS = f.qs.concat(f.extra ? (f.extra[(f.clusterOf || {})[st[f.subjKey]]] || []) : []); const A = st[k] || []; const N = QS.length; const done = A.length >= N; const q = QS[Math.min(A.length, N - 1)];
    out['quiz_' + k] = { n: Math.min(A.length + 1, N), total: N, asking: !done, done, title: q.t, canBack: A.length > 0,
      bar: 'display:block;height:100%;border-radius:99px;background:#4f46e5;width:' + Math.round(100 * A.length / N) + '%',
      back: () => this.setState({ [k]: A.slice(0, -1) }), restart: () => this.setState({ [k]: [] }),
      opts: q.opts.map(o => ({ label: o[1], desc: o[2] || '', pick: () => this.setState({ [k]: A.concat([o[0]]) }) })) }; }
  if (f.type === 'multi') { const cur = st[k] || []; out['chips_' + k] = f.opts.filter(o => !f.filterBy || o[2] === st[f.filterBy]).map(o => ({ label: o[1], style: cur.indexOf(o[0]) >= 0 ? on : off, pick: () => this.setState({ [k]: cur.indexOf(o[0]) >= 0 ? cur.filter(x => x !== o[0]) : cur.concat([o[0]]) }) })); }
  if (f.type === 'text') { out['val_' + k] = st[k] || ''; out['ch_' + k] = (e) => this.setState({ [k]: e.target.value }); }
  if (f.type === 'number') { out['val_' + k] = st[k] === '' || st[k] == null ? '' : String(st[k]); out['ch_' + k] = (e) => this.setState({ [k]: e.target.value === '' ? '' : Number(e.target.value) }); }
});
const self = this; const cache = this._c || (this._c = {});
const get = (url) => { if (typeof window === 'undefined') return null; if (!(url in cache)) { cache[url] = null; fetch(url).then(r => r.json()).then(j => { cache[url] = j; self.setState({ _t: Date.now() }); }).catch(() => { cache[url] = { error: true }; self.setState({ _t: Date.now() }); }); } return cache[url]; };
const H = { gbp, pct, barStyle, bandStyle, get };
const s = (function (st, H) {
const T = [{"i": "Edinburgh", "u": "A100", "g": "All Applicants", "s": 1850, "k": "now", "sj": "Band 4 Not Accepted", "h": "/ucat/medical-schools/university-of-edinburgh-a100"}, {"i": "Sheffield", "u": "A100", "g": "All Eligible Applicants", "s": 1800, "k": "now", "sj": "", "h": "/ucat/medical-schools/university-of-sheffield-a100"}, {"i": "Sheffield", "u": "A101", "g": "Eligible WP Graduate Applicants", "s": 1800, "k": "now", "sj": "", "h": "/ucat/medical-schools/university-of-sheffield-a101"}, {"i": "Keele", "u": "A100", "g": "Home", "s": 1700, "k": "now", "sj": "Minimum SJT Band 3", "h": "/ucat/medical-schools/keele-university-a100"}, {"i": "Keele", "u": "A100", "g": "International", "s": 1950, "k": "now", "sj": "Minimum SJT Band 3", "h": "/ucat/medical-schools/keele-university-a100"}, {"i": "Keele", "u": "A104", "g": "Home", "s": 1700, "k": "now", "sj": "Minimum SJT Band 3", "h": "/ucat/medical-schools/keele-university-a104"}, {"i": "Imperial College London", "u": "A100", "g": "Home", "s": 2320, "k": "past", "sj": "Band 3 Minimum; Band 4 Discounted", "h": "/ucat/medical-schools/imperial-college-london-a100"}, {"i": "Imperial College London", "u": "A100", "g": "Contextual", "s": 2170, "k": "past", "sj": "Band 3 Minimum; Band 4 Discounted", "h": "/ucat/medical-schools/imperial-college-london-a100"}, {"i": "Imperial College London", "u": "A100", "g": "Overseas", "s": 2310, "k": "past", "sj": "Band 3 Minimum; Band 4 Discounted", "h": "/ucat/medical-schools/imperial-college-london-a100"}, {"i": "Bristol", "u": "A100", "g": "Home", "s": 2240, "k": "past", "sj": "", "h": "/ucat/medical-schools/university-of-bristol-a100"}, {"i": "Bristol", "u": "A100", "g": "Overseas", "s": 2270, "k": "past", "sj": "", "h": "/ucat/medical-schools/university-of-bristol-a100"}, {"i": "Bristol", "u": "A108", "g": "Gateway Applicants", "s": 1800, "k": "past", "sj": "", "h": "/ucat/medical-schools/university-of-bristol-a108"}, {"i": "Manchester", "u": "A106", "g": "Standard Home", "s": 2060, "k": "past", "sj": "Band 1 or 2", "h": "/ucat/medical-schools/university-of-manchester-a106"}, {"i": "Manchester", "u": "A106", "g": "WP+", "s": 1960, "k": "past", "sj": "Band 1 or 2", "h": "/ucat/medical-schools/university-of-manchester-a106"}, {"i": "Manchester", "u": "A106", "g": "Overseas", "s": 2250, "k": "past", "sj": "Band 1 or 2", "h": "/ucat/medical-schools/university-of-manchester-a106"}, {"i": "Manchester", "u": "A101", "g": "Home", "s": 2080, "k": "past", "sj": "Band 1 or 2", "h": "/ucat/medical-schools/university-of-manchester-a101"}, {"i": "Manchester", "u": "A101", "g": "Overseas", "s": 2310, "k": "past", "sj": "Band 1 or 2", "h": "/ucat/medical-schools/university-of-manchester-a101"}, {"i": "Pears Cumbria", "u": "A102", "g": "Home", "s": 1960, "k": "past", "sj": "", "h": "/ucat/medical-schools/pears-cumbria-school-of-medicine-a102"}, {"i": "Pears Cumbria", "u": "A102", "g": "Contextual", "s": 1910, "k": "past", "sj": "", "h": "/ucat/medical-schools/pears-cumbria-school-of-medicine-a102"}];
const D = [[10,1590],[20,1700],[30,1780],[40,1850],[50,1920],[60,1980],[70,2050],[80,2140],[90,2250]];
const u = Number(st.ucat); const ok = u >= 900 && u <= 2700;
let place = 'Enter Your UCAT Total';
if (ok) { if (u < 1590) place = 'Below the 10th Percentile'; else if (u >= 2250) place = 'Top 10% of 2026 Test Takers'; else { const i = D.findIndex((x, j) => u >= x[1] && (j === D.length - 1 || u < D[j + 1][1])); place = 'Between the ' + D[i][0] + 'th & ' + (D[i][0] + 10) + 'th Percentile'; } }
const sjt4 = st.sjt === '4';
const L = T.filter(t => t.k === st.show);
return { title: place, lead: ok ? 'Compared With 42,359 UCAT Tests Sat in 2026.' : '',
 stats: [ { value: ok ? String(u) : '—', label: 'Your Total', note: 'Out of 2700' }, { value: '1920', label: '2026 Median', note: 'Mean 1918' } ],
 rows: L.map(t => { const meets = ok && u >= t.s && !(sjt4 && /Band 4|Band 3|Band 1 or 2/i.test(t.sj)) && !(st.sjt === '3' && /Band 1 or 2/i.test(t.sj));
   return { a: t.i + ' (' + t.u + ') · ' + t.g, n: (t.k === 'now' ? 'Published Minimum: ' : 'Past Threshold: ') + t.s + (t.sj ? ' · SJT: ' + t.sj : ''), b: !ok ? '—' : meets ? (t.k === 'now' ? 'Meets Minimum' : 'Above Past Threshold') : 'Below', band: !ok ? '' : meets ? 'Strong' : 'Reach', h: t.h }; }),
 listTitle: 'How Schools Use the UCAT', list: [ 'Most Schools Rank Applicants by UCAT, With No Fixed Cut-Off.', 'A Few Publish a Minimum Score or SJT Band.', 'Past Thresholds Move Each Year With the Applicant Pool.', 'Apply Where Your Score Is Strongest, Not Just Where You Like.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; if (!r.h) r.h = undefined; });
out.s = s;
out.source = 'Sources: ' + "UCAT 2026 Test Statistics (42,359 Tests); Published UCAT Minimums & Thresholds From Each University. Checked 19 September 2026." + ' Checked ' + CHECKED + '.';
return out;
}
}
