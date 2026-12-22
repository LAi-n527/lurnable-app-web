// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"route": "A100", "pref": "unsure"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "route", "type": "chips", "label": "Route", "opts": [["A100", "Standard Entry (A100)"], ["A101", "Graduate Entry (A101)"]]}, {"k": "pref", "type": "chips", "label": "What Matters Most to You?", "opts": [["ucat", "A Strong UCAT"], ["gcse", "A Strong GCSE Record"], ["odds", "Higher Admission Rate"], ["unsure", "Not Sure Yet"]]}];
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
const G = {"Cambridge|A100": {"c": "MB BChir Medicine", "y": 6, "use": "UCAT Considered With Academic Record & Interview; No Minimum Threshold Stated", "sj": "SJT Not Used for 2027 Entry", "iv": "In-Person/Online Traditional Panel", "h": "/medical-schools/university-of-cambridge/mb-bchir-medicine-a100"}, "Cambridge|A101": {"c": "MB BChir Medicine Graduate Entry", "y": 4, "use": "UCAT Considered With Academics & Other Evidence; No Minimum Threshold Stated", "sj": "SJT Not Used for 2027 Entry", "iv": "Online MMI + Asynchronous Video", "h": "/medical-schools/university-of-cambridge/mb-bchir-medicine-graduate-entry-a101"}, "Oxford|A100": {"c": "BM BCh Medicine", "y": 6, "use": "Contextualised GCSE Measure Combined 50:50 With UCAT Normalised to Oxford Applicant Cohort for Preliminary Shortlist", "sj": "Not Stated", "iv": "Online Traditional Panel", "h": "/medical-schools/university-of-oxford/bm-bch-medicine-a100"}, "Oxford|A101": {"c": "BM BCh Medicine Graduate Entry", "y": 4, "use": "Application Score Considered Alongside UCAT Decile Score for Shortlisting", "sj": "Not Stated", "iv": "Online Traditional Panel", "h": "/medical-schools/university-of-oxford/bm-bch-medicine-graduate-entry-a101"}};
const o = G['Oxford|' + st.route], c = G['Cambridge|' + st.route];
const std = st.route === 'A100';
const lean = { ucat: ['Look Closely at Oxford', 'Oxford Weighs Your UCAT Heavily, 50:50 With Your GCSEs, for Shortlisting.'],
  gcse: ['Both Value Strong GCSEs', 'Oxford Scores GCSEs in Context; Cambridge Reads Your Whole Academic Record.'],
  odds: ['Cambridge Has the Higher Published Rate', 'Cambridge: 20% Offer Rate (2025). Oxford: 11% Success Rate (3-Year Average).'],
  unsure: ['Compare Both Below', 'Look at How Each Uses the UCAT, & Which Interview Style Suits You.'] }[st.pref];
return { title: lean[0], lead: lean[1],
 stats: std ? [ { value: '11%', label: 'Oxford Success Rate', note: '3-Year Average' }, { value: '20%', label: 'Cambridge Offer Rate', note: '307 Offers, 1,530 Applications (2025)' } ] : [],
 rows: [
  { a: 'Course', n: 'Oxford · Cambridge', b: o.c + ' · ' + c.c, bs: 'font-weight:700;flex:1 1 220px' },
  { a: 'Length', n: 'Oxford · Cambridge', b: o.y + ' Years · ' + c.y + ' Years', bs: 'font-weight:700' },
  { a: 'Oxford: How the UCAT Is Used', n: o.use, b: 'UCAT', h: o.h },
  { a: 'Cambridge: How the UCAT Is Used', n: c.use, b: 'UCAT', h: c.h },
  { a: 'SJT', n: 'Oxford: ' + o.sj + ' · Cambridge: ' + c.sj, b: '' },
  { a: 'Interview', n: 'Oxford: ' + o.iv + ' · Cambridge: ' + c.iv, b: '' } ].concat(std ? [ { a: 'Typical Offer (A-Levels)', n: 'Oxford · Cambridge', b: 'A*AA · A*A*A', bs: 'font-weight:700' } ] : []),
 listTitle: 'Before You Choose', list: [ 'You Can Apply to Only One of Oxford or Cambridge Each Year.', 'Use Your Other 3 Medicine Choices Where Your UCAT Is Strongest.', 'Both Are Collegiate: Choose a College or Make an Open Application.', 'Both Teach Science First, Then Clinical Years.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; if (!r.h) r.h = undefined; });
out.s = s;
out.source = 'Sources: ' + "Oxford & Cambridge Admissions Statistics; Medical Schools Council 2027 Course List. Checked December 2026." + ' Checked ' + CHECKED + '.';
return out;
}
}
