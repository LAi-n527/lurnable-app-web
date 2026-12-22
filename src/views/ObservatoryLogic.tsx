// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"s": "Medicine"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "s", "type": "select", "label": "Subject", "opts": [["Medicine", "Medicine"], ["Law", "Law"], ["Mathematics", "Mathematics"], ["Computer Science", "Computer Science"], ["Economics", "Economics"], ["Engineering", "Engineering"], ["History", "History"], ["Geography", "Geography"], ["Physics", "Physics"], ["Chemistry", "Chemistry"], ["Biology", "Biology"]]}];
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
const R = [{"s": "Medicine", "o": 11, "on": "Medicine", "c": 20, "cn": "Medicine"}, {"s": "Law", "o": 10, "on": "Law", "c": 18, "cn": "Law"}, {"s": "Mathematics", "o": 9, "on": "Mathematics", "c": 27, "cn": "Mathematics"}, {"s": "Computer Science", "o": 7, "on": "Computer Science", "c": 9, "cn": "Computer Science"}, {"s": "Economics", "o": 5, "on": "Economics & Management", "c": 12, "cn": "Economics"}, {"s": "Engineering", "o": 15, "on": "Engineering Science", "c": 12, "cn": "Engineering"}, {"s": "History", "o": 23, "on": "History", "c": 38, "cn": "History"}, {"s": "Geography", "o": 22, "on": "Geography", "c": 37, "cn": "Geography"}, {"s": "Physics", "o": 11, "on": "Physics", "c": 25, "cn": "Natural Sciences"}, {"s": "Chemistry", "o": 17, "on": "Chemistry", "c": 25, "cn": "Natural Sciences"}, {"s": "Biology", "o": 15, "on": "Biology", "c": 25, "cn": "Natural Sciences"}];
const r = R.find(x => x.s === st.s) || R[0]; const mx = Math.max(...R.map(x => Math.max(x.o, x.c)));
return { title: r.s, lead: r.cn === 'Natural Sciences' && r.s !== 'Natural Sciences' ? 'At Cambridge, ' + r.s + ' Is Studied Within Natural Sciences.' : 'Higher Means More Applicants Get an Offer.',
 barsTitle: 'Share of Applicants Getting an Offer', bars: [ { label: 'Oxford · ' + r.on, value: r.o + '%', bar: H.barStyle(r.o, mx, '#4f46e5') }, { label: 'Cambridge · ' + r.cn, value: r.c + '%', bar: H.barStyle(r.c, mx, '#0f766e') } ],
 rows: R.map(x => ({ a: x.s, n: 'Oxford ' + x.o + '% · Cambridge ' + x.c + '%', b: x.o < x.c ? 'Oxford Tighter' : x.o > x.c ? 'Cambridge Tighter' : 'Similar', bs: 'font-weight:700' })),
 listTitle: 'Worth Knowing', list: [ 'About 3 in 10 Successful Oxford Applicants Get Their Offer From a Different College.', 'You Can Apply to Oxford or Cambridge in the Same Year, Not Both.', 'Cambridge Teaches Biology, Chemistry & Physics Within Natural Sciences.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "University of Oxford Course Pages (3-Year Averages); University of Cambridge Admissions Statistics (2025 Cycle); Oxford Admissions Report (College Reallocation)." + ' Checked ' + CHECKED + '.';
return out;
}
}
