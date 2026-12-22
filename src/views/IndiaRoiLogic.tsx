// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"fee": 2.5, "live": 1.5, "yrs": 4, "sal": 8, "g": "8"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "fee", "type": "number", "label": "Fees per Year (\u20b9 Lakh)", "ph": "e.g. 2.5"}, {"k": "live", "type": "number", "label": "Living Costs per Year (\u20b9 Lakh)", "ph": "e.g. 1.5"}, {"k": "yrs", "type": "chips", "label": "Course Length", "opts": [[3, "3 Years"], [4, "4 Years"], [5, "5 Years"], [6, "6 Years"]]}, {"k": "sal", "type": "number", "label": "Expected Starting Salary (\u20b9 Lakh a Year)", "ph": "e.g. 8", "hint": "Use the Median From the College\u2019s Placement Report, Not the Highest."}, {"k": "g", "type": "chips", "label": "Yearly Salary Growth", "opts": [["5", "Steady 5%"], ["8", "Good 8%"], ["12", "Fast 12%"]]}];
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
  if (f.type === 'text') { out['val_' + k] = st[k] || ''; out['ch_' + k] = (e) => this.setState({ [k]: e.target.value }); }
  if (f.type === 'number') { out['val_' + k] = st[k] === '' || st[k] == null ? '' : String(st[k]); out['ch_' + k] = (e) => this.setState({ [k]: e.target.value === '' ? '' : Number(e.target.value) }); }
});
const self = this; const cache = this._c || (this._c = {});
const get = (url) => { if (typeof window === 'undefined') return null; if (!(url in cache)) { cache[url] = null; fetch(url).then(r => r.json()).then(j => { cache[url] = j; self.setState({ _t: Date.now() }); }).catch(() => { cache[url] = { error: true }; self.setState({ _t: Date.now() }); }); } return cache[url]; };
const H = { gbp, pct, barStyle, bandStyle, get };
const s = (function (st, H) {

const n = (k) => (st[k] === '' || st[k] == null) ? 0 : Number(st[k]);
const cost = (n('fee') + n('live')) * st.yrs; const g = Number(st.g) / 100; const sal = n('sal');
let earned = 0, be = 0; const bars = [];
for (let y = 1; y <= 10; y++) { const s = sal * Math.pow(1 + g, y - 1); earned += s * 0.3; if (!be && earned >= cost) be = y; if (y === 1 || y === 5 || y === 10) bars.push([y, s]); }
const L = (v) => '₹' + v.toFixed(1) + 'L';
const mx = Math.max(...bars.map(b => b[1]), 1);
return { title: cost > 0 ? 'Total Cost ' + L(cost) : 'Enter Your Figures', lead: sal > 0 ? (be ? 'Paid Back in About ' + be + ' Year' + (be > 1 ? 's' : '') + ' if You Save 30% of Your Salary.' : 'Takes Over 10 Years to Pay Back at 30% Savings.') : '',
 stats: [ { value: L(cost), label: 'Total Cost', note: 'Fees & Living, ' + st.yrs + ' Years' }, { value: be ? be + ' Years' : '10+ Years', label: 'Pay-Back Time', note: 'Saving 30% of Salary' }, { value: L(sal * Math.pow(1 + g, 9)), label: 'Salary in Year 10', note: 'At ' + st.g + '% Growth' }, { value: sal > 0 ? (cost / sal).toFixed(1) + '×' : '—', label: 'Cost vs Starting Salary', note: 'Lower Is Better' } ],
 barsTitle: 'Your Salary Over Time', bars: bars.map(([y, s]) => ({ label: 'Year ' + y, value: L(s), bar: H.barStyle(s, mx, '#4f46e5') })) };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Your Own Figures; Pay-Back Assumes You Save 30% of Your Salary." + ' Checked ' + CHECKED + '.';
return out;
}
}
