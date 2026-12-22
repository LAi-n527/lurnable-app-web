// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"region": "UK", "city": "London", "style": "mid"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "region", "type": "chips", "label": "Region", "opts": [["UK", "UK"], ["Europe", "Europe"], ["India", "India"], ["Asia-Pacific", "Asia-Pacific"], ["North America", "North America"]]}, {"k": "city", "type": "select", "label": "City", "filterBy": "region", "opts": [["London", "London", "UK"], ["Manchester", "Manchester", "UK"], ["Edinburgh", "Edinburgh", "UK"], ["Glasgow", "Glasgow", "UK"], ["Birmingham", "Birmingham", "UK"], ["Leeds", "Leeds", "UK"], ["Bristol", "Bristol", "UK"], ["Sheffield", "Sheffield", "UK"], ["Nottingham", "Nottingham", "UK"], ["Newcastle", "Newcastle", "UK"], ["Cardiff", "Cardiff", "UK"], ["Exeter", "Exeter", "UK"], ["Berlin", "Berlin", "Europe"], ["Munich", "Munich", "Europe"], ["Amsterdam", "Amsterdam", "Europe"], ["Paris", "Paris", "Europe"], ["Barcelona", "Barcelona", "Europe"], ["Vienna", "Vienna", "Europe"], ["Dublin", "Dublin", "Europe"], ["Bangalore", "Bangalore", "India"], ["Delhi / NCR", "Delhi / NCR", "India"], ["Mumbai", "Mumbai", "India"], ["Pune", "Pune", "India"], ["Hyderabad", "Hyderabad", "India"], ["Chennai", "Chennai", "India"], ["Singapore", "Singapore", "Asia-Pacific"], ["Sydney", "Sydney", "Asia-Pacific"], ["Toronto", "Toronto", "North America"]]}, {"k": "style", "type": "chips", "label": "Budget Style", "opts": [["low", "Careful"], ["mid", "Typical"], ["high", "Comfortable"]]}];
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
const C = [{"n": "London", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [950, 1500], "food": [265, 380], "tr": [135, 175], "ut": [85, 130]}, {"n": "Manchester", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [580, 900], "food": [190, 295], "tr": [75, 105], "ut": [65, 95]}, {"n": "Edinburgh", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [690, 1000], "food": [190, 295], "tr": [70, 95], "ut": [70, 100]}, {"n": "Glasgow", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [570, 850], "food": [170, 275], "tr": [65, 90], "ut": [60, 85]}, {"n": "Birmingham", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [530, 820], "food": [170, 270], "tr": [65, 95], "ut": [60, 90]}, {"n": "Leeds", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [550, 840], "food": [175, 275], "tr": [65, 95], "ut": [60, 85]}, {"n": "Bristol", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [680, 1000], "food": [200, 295], "tr": [70, 100], "ut": [65, 90]}, {"n": "Sheffield", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [500, 760], "food": [160, 250], "tr": [60, 85], "ut": [55, 80]}, {"n": "Nottingham", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [490, 750], "food": [160, 250], "tr": [60, 85], "ut": [55, 80]}, {"n": "Newcastle", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [485, 730], "food": [155, 240], "tr": [60, 85], "ut": [55, 78]}, {"n": "Cardiff", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [490, 750], "food": [160, 250], "tr": [60, 85], "ut": [55, 80]}, {"n": "Exeter", "co": "UK", "r": "UK", "cur": "\u00a3", "rent": [590, 880], "food": [180, 275], "tr": [65, 90], "ut": [60, 85]}, {"n": "Berlin", "co": "Germany", "r": "Europe", "cur": "\u20ac", "rent": [700, 1050], "food": [210, 340], "tr": [29, 87], "ut": [85, 140]}, {"n": "Munich", "co": "Germany", "r": "Europe", "cur": "\u20ac", "rent": [900, 1400], "food": [230, 360], "tr": [29, 85], "ut": [85, 140]}, {"n": "Amsterdam", "co": "Netherlands", "r": "Europe", "cur": "\u20ac", "rent": [980, 1500], "food": [235, 360], "tr": [87, 115], "ut": [90, 140]}, {"n": "Paris", "co": "France", "r": "Europe", "cur": "\u20ac", "rent": [980, 1500], "food": [265, 400], "tr": [93, 115], "ut": [95, 150]}, {"n": "Barcelona", "co": "Spain", "r": "Europe", "cur": "\u20ac", "rent": [760, 1150], "food": [215, 340], "tr": [55, 85], "ut": [75, 120]}, {"n": "Vienna", "co": "Austria", "r": "Europe", "cur": "\u20ac", "rent": [740, 1100], "food": [215, 340], "tr": [30, 75], "ut": [80, 130]}, {"n": "Dublin", "co": "Ireland", "r": "Europe", "cur": "\u20ac", "rent": [1050, 1600], "food": [265, 400], "tr": [108, 160], "ut": [108, 170]}, {"n": "Bangalore", "co": "India", "r": "India", "cur": "\u20b9", "rent": [17000, 31000], "food": [5500, 9500], "tr": [2200, 4500], "ut": [2200, 3800]}, {"n": "Delhi / NCR", "co": "India", "r": "India", "cur": "\u20b9", "rent": [14000, 28000], "food": [5000, 8500], "tr": [2200, 4500], "ut": [2200, 3800]}, {"n": "Mumbai", "co": "India", "r": "India", "cur": "\u20b9", "rent": [20000, 38000], "food": [6000, 9500], "tr": [1600, 3200], "ut": [2700, 4300]}, {"n": "Pune", "co": "India", "r": "India", "cur": "\u20b9", "rent": [12000, 24000], "food": [4500, 7500], "tr": [1700, 3200], "ut": [2000, 3200]}, {"n": "Hyderabad", "co": "India", "r": "India", "cur": "\u20b9", "rent": [12000, 24000], "food": [4500, 7500], "tr": [1700, 3200], "ut": [2000, 3000]}, {"n": "Chennai", "co": "India", "r": "India", "cur": "\u20b9", "rent": [10000, 20000], "food": [4200, 7000], "tr": [1700, 3000], "ut": [2000, 3000]}, {"n": "Singapore", "co": "Singapore", "r": "Asia-Pacific", "cur": "SGD", "rent": [1350, 1950], "food": [320, 480], "tr": [130, 170], "ut": [110, 165]}, {"n": "Sydney", "co": "Australia", "r": "Asia-Pacific", "cur": "AUD", "rent": [1550, 2300], "food": [380, 560], "tr": [160, 225], "ut": [120, 190]}, {"n": "Toronto", "co": "Canada", "r": "North America", "cur": "CAD", "rent": [1450, 2150], "food": [380, 540], "tr": [145, 195], "ut": [115, 175]}];
let c = C.find(x => x.n === st.city) || C[0];
if (c.r !== st.region) { const f = C.find(x => x.r === st.region); if (f) c = f; }
const pick = (r) => st.style === 'low' ? r[0] : st.style === 'high' ? r[1] : Math.round((r[0] + r[1]) / 2);
const cur = c.cur.length > 1 ? c.cur + ' ' : c.cur;
const m = (n) => cur + Math.round(n).toLocaleString('en-GB');
const L = [['Rent', c.rent], ['Food', c.food], ['Transport', c.tr], ['Bills', c.ut]].map(([l, r]) => [l, pick(r)]);
const tot = L.reduce((s, x) => s + x[1], 0); const mx = Math.max(...L.map(x => x[1]));
const rows = [];
if (c.co === 'UK') { const v = c.n === 'London' ? 1570 : 1203; rows.push({ a: 'UK Student Visa: Money to Show', n: 'Per Month, for Up to 9 Months', b: '£' + v.toLocaleString('en-GB') }); }
return { title: c.n + ': ' + m(tot) + ' a Month', lead: 'Rent, Food, Transport & Bills for One Student.',
 stats: [ { value: m(tot), label: 'Per Month', note: 'Before Course Costs' }, { value: m(tot * 9), label: 'Per Academic Year', note: '9 Months' }, { value: m(tot * 12), label: 'Per Full Year', note: '12 Months' }, { value: Math.round(100 * L[0][1] / tot) + '%', label: 'Goes on Rent', note: 'Your Biggest Cost' } ],
 barsTitle: 'Where the Money Goes', bars: L.map(([l, v]) => ({ label: l, value: m(v), bar: H.barStyle(v, mx, '#4f46e5') })), rows };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Lurnable Estimates of Typical Student Costs (Dec 2026); GOV.UK Student Visa Money Requirement." + ' Checked ' + CHECKED + '.';
return out;
}
}
