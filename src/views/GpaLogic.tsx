// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"sys": "uk", "val": 65}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "sys", "type": "chips", "label": "I Have", "opts": [["uk", "UK Mark (%)"], ["us", "US GPA (4.0)"], ["in", "Indian Marks (%)"], ["cg", "Indian CGPA (10)"]]}, {"k": "val", "type": "number", "label": "Your Grade", "ph": "e.g. 65", "hint": "A Percentage, a GPA Out of 4.0 or a CGPA Out of 10."}];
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

const T = [
 { c: 'First Class (1st)', uk: '70%+', us: '3.7–4.0', ind: '70%+', cg: '8.0–10' },
 { c: 'Upper Second (2:1)', uk: '60–69%', us: '3.3–3.6', ind: '60–69%', cg: '6.5–7.9' },
 { c: 'Lower Second (2:2)', uk: '50–59%', us: '3.0–3.2', ind: '50–59%', cg: '5.5–6.4' },
 { c: 'Third Class (3rd)', uk: '40–49%', us: '2.5–2.9', ind: '40–49%', cg: '4.0–5.4' } ];
const x = st.val === '' ? 0 : st.val;
const cut = { uk: [70, 60, 50, 40], in: [70, 60, 50, 40], us: [3.7, 3.3, 3.0, 2.5], cg: [8, 6.5, 5.5, 4] }[st.sys];
let i = cut.findIndex(c => x >= c); const below = i < 0; if (below) i = 3;
const r = T[i];
return { title: below ? 'Below a Third' : r.c, lead: below ? 'Below the Usual Pass Mark for a UK Honours Degree.' : 'Your Grade Is Roughly Equal To:',
 stats: [ { value: r.uk, label: 'UK Mark', note: r.c }, { value: r.us, label: 'US GPA', note: 'Out of 4.0' }, { value: r.ind, label: 'Indian Marks', note: 'Many UK Universities Accept Lower From Top Institutions' }, { value: r.cg, label: 'Indian CGPA', note: 'Out of 10; Varies by University' } ],
 rows: T.map((t, j) => ({ a: t.c, n: 'UK ' + t.uk + ' · India ' + t.ind + ' · CGPA ' + t.cg, b: 'GPA ' + t.us, bs: j === i && !below ? 'background:#1e174d;color:#fff;border-radius:99px;padding:6px 12px;font:800 13px Figtree,sans-serif' : 'font-weight:800' })) };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Common UK, US & Indian Grade Equivalents Used in University Admissions." + ' Checked ' + CHECKED + '.';
return out;
}
}
