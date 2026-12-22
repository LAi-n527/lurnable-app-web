// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"fam": "Economics", "q": ""}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "fam", "type": "select", "label": "Course Area", "opts": [["Agriculture & Allied", "Agriculture & Allied"], ["Commerce & Finance", "Commerce & Finance"], ["Computer Science & Data", "Computer Science & Data"], ["Design & Creative Arts", "Design & Creative Arts"], ["Economics", "Economics"], ["Education", "Education"], ["Engineering & Technology", "Engineering & Technology"], ["Health & Allied", "Health & Allied"], ["Humanities & Social Sciences", "Humanities & Social Sciences"], ["Interdisciplinary & Liberal Arts", "Interdisciplinary & Liberal Arts"], ["Languages & Literature", "Languages & Literature"], ["Law", "Law"], ["Life Sciences", "Life Sciences"], ["Management & Business", "Management & Business"], ["Mathematics & Statistics", "Mathematics & Statistics"], ["Media & Journalism", "Media & Journalism"], ["Physical Sciences", "Physical Sciences"], ["Psychology", "Psychology"], ["Sports & Physical Education", "Sports & Physical Education"], ["Tourism & Hospitality", "Tourism & Hospitality"], ["Other / Specialist", "Other / Specialist"]]}, {"k": "q", "type": "text", "label": "University or Course (Optional)", "ph": "e.g. Delhi or Economics"}];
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

const q = (st.q || '').trim();
const j = H.get('/api/cuet/programmes?limit=12&family=' + encodeURIComponent(st.fam) + (q.length >= 3 ? '&search=' + encodeURIComponent(q) : ''));
const tc = (s) => String(s || '').toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\b(Of|And|The|In|For)\b/g, (m) => m.toLowerCase());
if (!j) return { title: 'Loading Programmes…', lead: '' };
if (j.error || !j.programmes) return { title: 'Programme Data Is Updating', lead: 'Please Try Again Shortly, or Check the NTA CUET Website.' };
const total = j.pagination ? j.pagination.total : j.programmes.length;
return { title: total.toLocaleString('en-IN') + ' Programmes', lead: 'Showing the First ' + j.programmes.length + '. Add a University or Course to Narrow It Down.',
 rows: j.programmes.map(p => ({ a: p.name, n: tc(p.institution && p.institution.name) + ' · Papers: ' + (p.cuetPapers || []).join(', '), b: p.minimumMarks ? 'Class XII: ' + p.minimumMarks + '%+' : 'See Source', bs: 'font-weight:700' })) };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "NTA CUET (UG) 2026 Participating Universities & Programme Mappings, Compiled by Lurnable." + ' Checked ' + CHECKED + '.';
return out;
}
}
