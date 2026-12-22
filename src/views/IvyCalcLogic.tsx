// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"sat": "1", "gpa": "2", "rigour": "1", "acts": "1"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "sat", "type": "select", "label": "SAT Score (or ACT Equivalent)", "opts": [["2", "1550\u20131600"], ["1", "1500\u20131540"], ["0", "1450\u20131490"], ["-1", "1400\u20131440"], ["-2", "Below 1400"], ["-1x", "Not Taking a Test"]]}, {"k": "gpa", "type": "chips", "label": "Unweighted GPA", "opts": [["2", "3.95 or Above"], ["1", "3.85\u20133.94"], ["0", "3.7\u20133.84"], ["-1", "Below 3.7"]]}, {"k": "rigour", "type": "chips", "label": "Course Choice", "opts": [["1", "Most Demanding Available"], ["0", "Some Advanced Courses"], ["-1", "Few Advanced Courses"]]}, {"k": "acts", "type": "chips", "label": "Best Activity or Achievement", "opts": [["2", "National or International"], ["1", "Regional or State"], ["0", "School Leadership"], ["-1", "Taking Part"]]}];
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
const S = [["Harvard", null, "Class of 2030 Rate Not Yet Published", 1], ["Yale", 4.2, "2,328 Admitted of 54,919", 1], ["Princeton", null, "Just Over 4% \u00b7 46,618 Applied", 1], ["Columbia", 4.2, "2,581 Admitted of 61,031", 1], ["Penn", 5.8, "3,575 Admitted of 61,264", 0], ["Brown", 5.4, "2,564 Admitted of 47,937", 0], ["Dartmouth", 5.8, "1,687 Admitted of 28,863", 0], ["Cornell", null, "5,776 Admitted; Applications Not Yet Published", 0]];
const n = (v) => Number(String(v).replace('x', ''));
const sc = n(st.sat) + n(st.gpa) + n(st.rigour) + n(st.acts);
const profile = sc >= 5 ? 'Possible' : 'Reach';
const R = S.map(([name, rate, note, top]) => ({ a: name, n: (rate ? rate.toFixed(1) + '% · ' : '') + note, band: top ? 'Reach' : profile }));
const reasons = [];
if (n(st.sat) >= 1) reasons.push('Your Test Score Is in the Range Most Admitted Students Have.'); else reasons.push('Most Ivies Now Require the SAT or ACT. A Higher Score Would Help.');
if (n(st.gpa) >= 1) reasons.push('Your GPA Matches Admitted Students.'); else reasons.push('Most Admitted Students Have Near-Perfect Grades.');
if (n(st.acts) >= 1) reasons.push('A Standout Achievement Beyond School Helps You Stand Out.'); else reasons.push('Build One Activity Into Something Recognised Beyond School.');
return { title: 'Your Ivy League Snapshot', band: profile, lead: profile === 'Possible' ? 'You Look Like Admitted Students. It Still Comes Down to Essays, Recommendations & Fit.' : 'Apply if You Love Them, but Build a Balanced List With Safer Choices Too.',
 rows: R, listTitle: 'What Stands Out', list: reasons };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Each University\u2019s Class of 2030 Admissions Figures, as Published Through 2026." + ' Checked ' + CHECKED + '.';
return out;
}
}
