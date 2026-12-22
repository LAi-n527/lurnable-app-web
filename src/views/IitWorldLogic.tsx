// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"goal": "open", "cost": "mid", "field": "sci", "rank": "mid"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "goal", "type": "chips", "label": "Where Do You Want to Work?", "opts": [["in", "In India"], ["open", "Not Sure Yet"], ["abroad", "Abroad Long Term"]]}, {"k": "cost", "type": "chips", "label": "How Much Does Cost Matter?", "opts": [["high", "A Lot"], ["mid", "Somewhat"], ["low", "Not Much, or Scholarships Cover It"]]}, {"k": "field", "type": "chips", "label": "What Do You Want to Study?", "opts": [["eng", "Engineering or Computing"], ["sci", "Pure Science or Research"], ["broad", "Economics, Arts or Something Broad"]]}, {"k": "rank", "type": "chips", "label": "Your JEE Advanced Prospects", "opts": [["top", "Likely a Top Rank"], ["mid", "Likely a Mid Rank"], ["none", "Not Taking JEE"]]}];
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
const W = {"goal": {"in": 1, "open": 0, "abroad": -2}, "cost": {"high": 2, "mid": 0, "low": -1}, "field": {"eng": 1, "sci": 0, "broad": -2}, "rank": {"top": 2, "mid": 0, "none": -3}};
const sc = Object.keys(W).reduce((s, k) => s + (W[k][st[k]] || 0), 0);
const iit = ['A Top-Firm Career in India’s Tech, Consulting or Finance', 'Low Cost & Strong Value for Money', 'A Peer Network Built Into Indian Industry', 'India’s Start-Up Scene'];
const abroad = ['A Long-Term Career or Life Abroad', 'Subjects IITs Offer Less, Like Economics, Arts or Design', 'A Broad, Flexible Degree', 'Global Exposure From Day One'];
const title = sc >= 2 ? 'Leaning Towards an IIT' : sc <= -2 ? 'Leaning Towards Studying Abroad' : 'Both Are Worth Exploring';
return { title, band: sc >= 2 ? 'IIT' : sc <= -2 ? 'Abroad' : 'Either', lead: 'Based on Your Answers. Talk It Through Before Deciding.',
 rows: [ { a: 'An IIT Suits You Best for', b: iit.join(' · '), bs: 'font-weight:600;flex:1 1 300px' }, { a: 'Abroad Suits You Best for', b: abroad.join(' · '), bs: 'font-weight:600;flex:1 1 300px' } ],
 listTitle: 'Your Next Steps', list: [ 'Shortlist Two IIT Branches & Two Universities Abroad.', 'Compare Total Cost, Including Living Costs.', 'Check Scholarships Before Ruling Abroad Out.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Lurnable Advisors\u2019 Guidance on IIT & International Routes." + ' Checked ' + CHECKED + '.';
return out;
}
}
