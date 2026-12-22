// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"where": "away", "income": 40000, "years": 3}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "where", "type": "chips", "label": "Where Will You Live?", "opts": [["home", "With Parents"], ["away", "Away, Outside London"], ["london", "Away, in London"], ["abroad", "Year Abroad"]]}, {"k": "income", "type": "number", "label": "Household Income (\u00a3 a Year)", "ph": "e.g. 40000", "hint": "Usually Your Parents\u2019 Income Before Tax, 2024\u201325 Tax Year."}, {"k": "years", "type": "chips", "label": "Course Length", "opts": [[3, "3 Years"], [4, "4 Years"], [5, "5 Years"], [6, "6 Years"]]}];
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

const MAX = { home: 9118, away: 10830, london: 14135, abroad: 12403 };
const MIN = { home: 4013, away: 5048, london: 7039, abroad: 5996 };
const TOP = { home: 58387, away: 62410, london: 70131, abroad: 66069 };
const FEE = 9790;
const w = st.where, inc = st.income === '' ? 0 : st.income;
const loan = inc <= 25000 ? MAX[w] : inc >= TOP[w] ? MIN[w] : Math.ceil(MAX[w] - (inc - 25000) * (MAX[w] - MIN[w]) / (TOP[w] - 25000));
const yr = loan + FEE;
const lead = inc <= 25000 ? 'You Would Get the Full Maintenance Loan.' : inc >= TOP[w] ? 'You Would Get the Minimum Maintenance Loan.' : 'Your Loan Falls as Household Income Rises Above £25,000.';
return { title: H.gbp(yr) + ' a Year', lead,
 stats: [
  { value: H.gbp(loan), label: 'Maintenance Loan', note: 'For Living Costs, per Year' },
  { value: H.gbp(FEE), label: 'Tuition Fee Loan', note: 'Paid to Your University' },
  { value: H.gbp(loan / 3), label: 'Paid Each Term', note: 'Into Your Bank, 3 Times a Year' },
  { value: H.gbp(yr * st.years), label: 'Total Borrowed', note: 'Over ' + st.years + ' Years, Before Interest' } ],
 barsTitle: 'Maintenance Loan Range for Your Situation',
 bars: [
  { label: 'Your Estimate', value: H.gbp(loan), bar: H.barStyle(loan, MAX[w], '#4f46e5') },
  { label: 'Maximum', value: H.gbp(MAX[w]), bar: H.barStyle(MAX[w], MAX[w], '#c9c3ec') },
  { label: 'Minimum', value: H.gbp(MIN[w]), bar: H.barStyle(MIN[w], MAX[w], '#c9c3ec') } ],
 listTitle: 'Good to Know',
 list: [ 'You Repay 9% of Income Over £25,000 a Year, From the April After You Leave.',
  'Anything Left Is Written Off After 40 Years.',
  'Ask Your University About Bursaries: They Don’t Have to Be Repaid.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "GOV.UK Student Finance 2026 to 2027 (Maximum & Minimum Loans, Tuition Fee Loan); Student Loan Repayment (Plan 5)." + ' Checked ' + CHECKED + '.';
return out;
}
}
