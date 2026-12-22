// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"pct": 96, "sec": "85"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "pct", "type": "number", "label": "CAT Overall Percentile", "ph": "e.g. 96.5", "hint": "General Category. Other Categories Have Lower Minimums."}, {"k": "sec", "type": "chips", "label": "Lowest Sectional Percentile", "opts": [["90", "90 or Above"], ["85", "85\u201389"], ["80", "80\u201384"], ["70", "Below 80"]]}];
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
const M = [["IIM Ahmedabad", 95], ["IIM Bangalore", 85], ["IIM Calcutta", 85], ["IIM Lucknow", 90], ["IIM Indore", 90], ["IIM Kozhikode", 85], ["IIM Mumbai", 85]];
const p = st.pct === '' ? 0 : st.pct; const s = Number(st.sec);
const rows = M.map(([n, m]) => ({ a: n, n: 'Published Overall Minimum: ' + m, band: p >= m && s >= 85 ? 'Possible' : p >= m ? 'Reach' : 'Reach', b: p >= m ? (s >= 85 ? 'Clears Minimum' : 'Check Sectionals') : 'Below Minimum' }));
rows.forEach(r => { r.bs = r.b === 'Clears Minimum' ? H.bandStyle('Possible') : H.bandStyle('Reach'); });
const n = rows.filter(r => r.b === 'Clears Minimum').length;
return { title: p > 0 ? n + ' of 7 IIMs: Minimum Cleared' : 'Enter Your Percentile', lead: 'Shortlists Also Weigh Class 10 & 12 Marks, Your Degree, Work Experience & Diversity.', rows,
 listTitle: 'Before You Apply', list: [ 'Read Each IIM’s Admission Policy: Weightings Differ.', 'Check Sectional Minimums, Not Just Overall.', 'Apply Widely: Newer IIMs Shortlist Through the Common Process.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Each IIM\u2019s Published Admission Policy for the 2026\u201328 Batch (IIM Ahmedabad: 2027\u201329); General Category Minimums." + ' Checked ' + CHECKED + '.';
return out;
}
}
