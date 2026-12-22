// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"rank": 2500, "br": "CSE"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "rank", "type": "number", "label": "JEE Advanced Rank (CRL)", "ph": "e.g. 2500", "hint": "Open Seats, Gender-Neutral. Category Seats Use Category Ranks."}, {"k": "br", "type": "chips", "label": "Branch", "opts": [["CSE", "Computer Science"], ["EE", "Electrical"], ["ME", "Mechanical"], ["CE", "Civil"]]}];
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
const R = {"CSE": {"IIT Bhubaneswar": 4899, "IIT Bombay": 67, "IIT Mandi": 3762, "IIT Delhi": 128, "IIT Indore": 1676, "IIT Kharagpur": 509, "IIT Hyderabad": 680, "IIT Jodhpur": 3755, "IIT Kanpur": 283, "IIT Madras": 151, "IIT Gandhinagar": 2315, "IIT Patna": 3635, "IIT Roorkee": 587, "IIT (ISM) Dhanbad": 4167, "IIT Ropar": 3214, "IIT (BHU) Varanasi": 1439, "IIT Guwahati": 822, "IIT Bhilai": 8886, "IIT Goa": 7024, "IIT Tirupati": 6030, "IIT Jammu": 7218, "IIT Dharwad": 8332}, "EE": {"IIT Bhubaneswar": 8668, "IIT Bombay": 411, "IIT Mandi": 7947, "IIT Delhi": 612, "IIT Indore": 3350, "IIT Kharagpur": 2190, "IIT Hyderabad": 1714, "IIT Jodhpur": 7713, "IIT Kanpur": 1171, "IIT Madras": 749, "IIT Gandhinagar": 4007, "IIT Roorkee": 2269, "IIT (ISM) Dhanbad": 8319, "IIT Ropar": 6599, "IIT (BHU) Varanasi": 3879, "IIT Bhilai": 11934, "IIT Goa": 11097, "IIT Palakkad": 10926}, "ME": {"IIT Bhubaneswar": 12064, "IIT Bombay": 1900, "IIT Mandi": 11085, "IIT Delhi": 2205, "IIT Indore": 7561, "IIT Kharagpur": 4588, "IIT Hyderabad": 4767, "IIT Jodhpur": 10844, "IIT Kanpur": 3178, "IIT Madras": 2619, "IIT Gandhinagar": 7236, "IIT Patna": 12088, "IIT Roorkee": 4453, "IIT (ISM) Dhanbad": 11303, "IIT Ropar": 10069, "IIT (BHU) Varanasi": 8010, "IIT Guwahati": 5642, "IIT Bhilai": 15260, "IIT Goa": 14290, "IIT Palakkad": 14360}, "CE": {"IIT Bhubaneswar": 16868, "IIT Bombay": 4417, "IIT Mandi": 15702, "IIT Delhi": 4901, "IIT Indore": 11604, "IIT Kharagpur": 8816, "IIT Hyderabad": 8928, "IIT Kanpur": 7177, "IIT Madras": 6225, "IIT Gandhinagar": 12508, "IIT Patna": 16097, "IIT Roorkee": 7765, "IIT (ISM) Dhanbad": 15329, "IIT Ropar": 14538, "IIT (BHU) Varanasi": 12331, "IIT Guwahati": 9883, "IIT Palakkad": 18196, "IIT Tirupati": 17682, "IIT Jammu": 18245}};
const r = st.rank === '' ? 0 : st.rank;
const L = Object.entries(R[st.br]).sort((a, b) => a[1] - b[1]);
const rows = L.filter(([n, c]) => r > 0 && r <= c * 1.25).map(([n, c]) => ({ a: n, n: 'Closed at Rank ' + c.toLocaleString('en-IN'), band: r <= c * 0.8 ? 'Strong' : r <= c ? 'Possible' : 'Reach' }));
const strong = rows.filter(x => x.band !== 'Reach').length;
return { title: r > 0 ? (strong + ' IITs Within Your Rank') : 'Enter Your Rank', lead: r > 0 ? (rows.length ? 'Strong: Well Inside Last Year’s Closing Rank. Possible: Just Inside. Reach: Up to 25% Beyond.' : 'No IIT Closed Near This Rank for This Branch in 2026. Try Another Branch, or NITs Through JoSAA.') : '',
 stats: [ { value: r > 0 ? r.toLocaleString('en-IN') : '—', label: 'Your Rank', note: 'Common Rank List' }, { value: L[0][1].toLocaleString('en-IN'), label: 'Toughest Closing Rank', note: L[0][0] } ], rows };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "JoSAA 2026 Opening & Closing Ranks, Round 5, IITs, Open Seats, Gender-Neutral." + ' Checked ' + CHECKED + '.';
return out;
}
}
