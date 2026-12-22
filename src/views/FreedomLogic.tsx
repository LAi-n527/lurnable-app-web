// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"cur": "GBP", "cost": 2500, "age": 17, "saved": 0, "monthly": 600, "ret": "5", "wr": "4"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "cur", "type": "chips", "label": "Currency", "opts": [["GBP", "\u00a3 Pounds"], ["INR", "\u20b9 Rupees"], ["USD", "$ Dollars"]]}, {"k": "cost", "type": "number", "label": "Monthly Lifestyle Cost (Today\u2019s Money)", "ph": "e.g. 2500"}, {"k": "age", "type": "number", "label": "Your Age", "ph": "e.g. 17"}, {"k": "saved", "type": "number", "label": "Savings So Far", "ph": "e.g. 0"}, {"k": "monthly", "type": "number", "label": "Monthly Saving Once Working", "ph": "e.g. 600"}, {"k": "ret", "type": "chips", "label": "Growth After Inflation", "opts": [["3", "Cautious 3%"], ["5", "Middle 5%"], ["7", "Bold 7%"]]}, {"k": "wr", "type": "chips", "label": "Yearly Spend From Savings", "opts": [["3.5", "3.5%"], ["4", "4%"]]}];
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

const sym = { GBP: '£', INR: '₹', USD: '$' }[st.cur];
const loc = st.cur === 'INR' ? 'en-IN' : 'en-GB';
const m = (n) => sym + Math.round(n).toLocaleString(loc);
const num = (k, d) => (st[k] === '' || st[k] == null) ? d : Number(st[k]);
const cost = num('cost', 0), age = num('age', 17), s0 = num('saved', 0), p = num('monthly', 0);
const r = Number(st.ret) / 100, wr = Number(st.wr) / 100;
const target = cost * 12 / wr;
const rm = Math.pow(1 + r, 1 / 12) - 1;
let bal = s0, n = 0; while (bal < target && n < 960) { bal = bal * (1 + rm) + p; n++; }
const yrs = n / 12; const reached = bal >= target && cost > 0;
const rows = [ { a: 'Growth After Inflation', n: 'Average Yearly Return Above Inflation', b: st.ret + '%' }, { a: 'Yearly Spend From Savings', n: 'Share of Savings Used Each Year', b: st.wr + '%' }, { a: 'All Figures', n: 'In Today’s Money', b: st.cur } ];
return { title: cost > 0 ? m(target) : 'Enter Your Monthly Cost', lead: cost > 0 ? 'Savings That Could Pay ' + m(cost) + ' a Month, Rising With Inflation.' : '',
 stats: [ { value: cost > 0 ? m(target) : '—', label: 'Freedom Number', note: 'Yearly Cost ÷ ' + st.wr + '%' }, { value: reached ? yrs.toFixed(1) + ' Years' : (p > 0 ? '80+ Years' : 'Add a Monthly Saving'), label: 'Time to Get There', note: 'Saving ' + m(p) + ' a Month' }, { value: reached ? 'Age ' + Math.round(age + yrs) : '—', label: 'Your Freedom Age', note: 'If Nothing Changes' }, { value: m(cost * 12), label: 'Yearly Lifestyle Cost', note: 'Today’s Money' } ],
 rows, listTitle: 'Ways to Get There Sooner', list: [ 'Save a Little More Each Year as Your Pay Rises.', 'Keep Big Fixed Costs, Like Rent, in Check.', 'Start Early: Time Matters More Than Amount.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Lurnable Illustration Using Compound Growth & a Fixed Yearly Withdrawal Rate." + ' Checked ' + CHECKED + '.';
return out;
}
}
