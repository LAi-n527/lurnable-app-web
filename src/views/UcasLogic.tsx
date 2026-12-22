// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"q": "al", "a1": "48", "a2": "48", "a3": "40", "a4": "0", "epq": "0", "bt": "144", "h1": "48", "h2": "48", "h3": "32", "s1": "24", "s2": "24", "s3": "16"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "q", "type": "chips", "label": "Qualification", "opts": [["al", "A-Levels"], ["bt", "BTEC Extended Diploma"], ["ib", "IB"]]}, {"k": "a1", "type": "select", "label": "A-Level 1", "opts": [["56", "A*"], ["48", "A"], ["40", "B"], ["32", "C"], ["24", "D"], ["16", "E"], ["0", "None"]], "when": ["q", ["al"]]}, {"k": "a2", "type": "select", "label": "A-Level 2", "opts": [["56", "A*"], ["48", "A"], ["40", "B"], ["32", "C"], ["24", "D"], ["16", "E"], ["0", "None"]], "when": ["q", ["al"]]}, {"k": "a3", "type": "select", "label": "A-Level 3", "opts": [["56", "A*"], ["48", "A"], ["40", "B"], ["32", "C"], ["24", "D"], ["16", "E"], ["0", "None"]], "when": ["q", ["al"]]}, {"k": "a4", "type": "select", "label": "A-Level 4", "opts": [["56", "A*"], ["48", "A"], ["40", "B"], ["32", "C"], ["24", "D"], ["16", "E"], ["0", "None"]], "when": ["q", ["al"]]}, {"k": "epq", "type": "select", "label": "Extended Project (EPQ)", "opts": [["28", "A*"], ["24", "A"], ["20", "B"], ["16", "C"], ["12", "D"], ["8", "E"], ["0", "None"]], "when": ["q", ["al"]]}, {"k": "bt", "type": "select", "label": "BTEC Extended Diploma Grade", "opts": [["168", "D*D*D*"], ["160", "D*D*D"], ["152", "D*DD"], ["144", "DDD"], ["128", "DDM"], ["112", "DMM"], ["96", "MMM"], ["80", "MMP"], ["64", "MPP"], ["48", "PPP"]], "when": ["q", ["bt"]]}, {"k": "h1", "type": "select", "label": "Higher Level Subject 1", "opts": [["56", "7"], ["48", "6"], ["32", "5"], ["24", "4"], ["12", "3"], ["0", "2 or Below"]], "when": ["q", ["ib"]]}, {"k": "h2", "type": "select", "label": "Higher Level Subject 2", "opts": [["56", "7"], ["48", "6"], ["32", "5"], ["24", "4"], ["12", "3"], ["0", "2 or Below"]], "when": ["q", ["ib"]]}, {"k": "h3", "type": "select", "label": "Higher Level Subject 3", "opts": [["56", "7"], ["48", "6"], ["32", "5"], ["24", "4"], ["12", "3"], ["0", "2 or Below"]], "when": ["q", ["ib"]]}, {"k": "s1", "type": "select", "label": "Standard Level Subject 1", "opts": [["28", "7"], ["24", "6"], ["16", "5"], ["12", "4"], ["6", "3"], ["0", "2 or Below"]], "when": ["q", ["ib"]]}, {"k": "s2", "type": "select", "label": "Standard Level Subject 2", "opts": [["28", "7"], ["24", "6"], ["16", "5"], ["12", "4"], ["6", "3"], ["0", "2 or Below"]], "when": ["q", ["ib"]]}, {"k": "s3", "type": "select", "label": "Standard Level Subject 3", "opts": [["28", "7"], ["24", "6"], ["16", "5"], ["12", "4"], ["6", "3"], ["0", "2 or Below"]], "when": ["q", ["ib"]]}];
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

const v = (k) => Number(st[k] || 0);
const tot = st.q === 'al' ? v('a1') + v('a2') + v('a3') + v('a4') + v('epq') : st.q === 'bt' ? v('bt') : v('h1') + v('h2') + v('h3') + v('s1') + v('s2') + v('s3');
const O = [['AAA', 144], ['AAB', 136], ['ABB', 128], ['BBB', 120], ['BBC', 112], ['CCC', 96]];
const reach = O.filter(o => tot >= o[1]).map(o => o[0]);
return { title: tot + ' UCAS Points', lead: reach.length ? 'That’s Equal to or Above ' + reach[0] + ' at A-Level (' + O.find(o => o[0] === reach[0])[1] + ' Points).' : 'Below CCC (96 Points). Foundation Years & Apprenticeships Are Worth a Look.',
 barsTitle: 'Compared With Common A-Level Offers', bars: [['You', tot]].concat(O).map(([l, p]) => ({ label: l === 'You' ? 'Your Total' : l + ' (' + p + ')', value: String(p), bar: H.barStyle(p, Math.max(tot, 168), l === 'You' ? '#4f46e5' : '#c9c3ec') })) };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "UCAS Tariff Tables (A-Level, EPQ, BTEC National Extended Diploma, IB Higher & Standard Level)." + ' Checked ' + CHECKED + '.';
return out;
}
}
