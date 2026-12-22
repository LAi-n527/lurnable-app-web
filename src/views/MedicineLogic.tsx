// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"ucat": 2050, "sjt": "2", "region": "England", "school": "Imperial College London (MBBS)", "exp": "some"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "ucat", "type": "number", "label": "UCAT Cognitive Total (900\u20132700)", "ph": "e.g. 2050"}, {"k": "sjt", "type": "chips", "label": "SJT Band", "opts": [["1", "Band 1"], ["2", "Band 2"], ["3", "Band 3"], ["4", "Band 4"]]}, {"k": "region", "type": "chips", "label": "Where Do You Want to Study?", "opts": [["England", "England"], ["Scotland", "Scotland"], ["Wales", "Wales"], ["Northern Ireland", "Northern Ireland"]]}, {"k": "school", "type": "select", "label": "Medical School", "filterBy": "region", "opts": [["Oxford (BM BCh)", "Oxford (BM BCh)", "England"], ["Cambridge (MB BChir)", "Cambridge (MB BChir)", "England"], ["Imperial College London (MBBS)", "Imperial College London (MBBS)", "England"], ["UCL (MBBS)", "UCL (MBBS)", "England"], ["King's College London (MBBS)", "King's College London (MBBS)", "England"], ["Edinburgh (MBChB)", "Edinburgh (MBChB)", "Scotland"], ["Manchester (MBChB)", "Manchester (MBChB)", "England"], ["Bristol (MBChB)", "Bristol (MBChB)", "England"], ["Nottingham (BMBS)", "Nottingham (BMBS)", "England"], ["Southampton (BM BS)", "Southampton (BM BS)", "England"], ["Birmingham (MBChB)", "Birmingham (MBChB)", "England"], ["Sheffield (MBChB)", "Sheffield (MBChB)", "England"], ["Cardiff (MBBCh)", "Cardiff (MBBCh)", "Wales"], ["Leeds (MBChB)", "Leeds (MBChB)", "England"], ["Newcastle (MBBS)", "Newcastle (MBBS)", "England"], ["Liverpool (MBChB)", "Liverpool (MBChB)", "England"], ["Glasgow (MBChB)", "Glasgow (MBChB)", "Scotland"], ["St Andrews (Preclinical)", "St Andrews (Preclinical)", "Scotland"], ["Queen Mary (MBBS)", "Queen Mary (MBBS)", "England"], ["St George's (MBBS)", "St George's (MBBS)", "England"], ["Dundee (MBChB)", "Dundee (MBChB)", "Scotland"], ["Aberdeen (MBChB)", "Aberdeen (MBChB)", "Scotland"], ["Hull York Medical School", "Hull York Medical School", "England"], ["Brighton & Sussex Medical School", "Brighton & Sussex Medical School", "England"], ["Keele (MBChB)", "Keele (MBChB)", "England"], ["Leicester (MBChB)", "Leicester (MBChB)", "England"], ["Norwich Medical School (MBBS)", "Norwich Medical School (MBBS)", "England"], ["Queen's University Belfast", "Queen's University Belfast", "Northern Ireland"], ["Ulster University (MBBCh)", "Ulster University (MBBCh)", "Northern Ireland"], ["Exeter (BMBS)", "Exeter (BMBS)", "England"], ["Plymouth (BMBS)", "Plymouth (BMBS)", "England"], ["Aston (MBChB)", "Aston (MBChB)", "England"], ["Lancaster (MBBS)", "Lancaster (MBBS)", "England"], ["Lincoln (BM)", "Lincoln (BM)", "England"], ["UCLan (MBChB)", "UCLan (MBChB)", "England"], ["Sunderland (MBChB)", "Sunderland (MBChB)", "England"], ["Anglia Ruskin (MBChB)", "Anglia Ruskin (MBChB)", "England"], ["Edge Hill (MBChB)", "Edge Hill (MBChB)", "England"], ["Kent & Medway (MBBS)", "Kent & Medway (MBBS)", "England"], ["Chester (MBChB)", "Chester (MBChB)", "England"], ["Liverpool John Moores (MBChB)", "Liverpool John Moores (MBChB)", "England"], ["Buckingham (MBChB)", "Buckingham (MBChB)", "England"], ["Suffolk (BM)", "Suffolk (BM)", "England"]]}, {"k": "exp", "type": "chips", "label": "Work Experience", "opts": [["ready", "Ready to Reflect On"], ["some", "Some, Building Reflection"], ["none", "Not Arranged Yet"]]}];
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

const D = [[10,1590],[20,1700],[30,1780],[40,1850],[50,1920],[60,1980],[70,2050],[80,2140],[90,2250]];
const u = st.ucat === '' ? 0 : st.ucat;
const ok = u >= 900 && u <= 2700;
let place = 'Enter a Score Between 900 & 2700';
if (ok) { if (u < 1590) place = 'Below the 10th Percentile'; else if (u >= 2250) place = 'Top 10% of the 2026 Cohort'; else { const i = D.findIndex((d, j) => u >= d[1] && (j === D.length - 1 || u < D[j + 1][1])); place = 'Between the ' + D[i][0] + 'th & ' + D[i + 1][0] + 'th Percentile'; } }
const SJT = { '1': '15% of Candidates', '2': '40% of Candidates', '3': '34% of Candidates', '4': '11% of Candidates' };
const sch = st.school;
const EXP = { ready: 'Good. Prepare Examples You Can Reflect On at Interview.', some: 'Keep a Short Log: What You Saw, Did & Learned.', none: 'Look for Volunteering or Care Work Now; Many Schools Expect It.' };
return { title: place, lead: ok ? 'Your Total Compared With 42,359 UCAT Tests Sat in 2026.' : '',
 stats: [ { value: ok ? String(u) : '—', label: 'Your UCAT Total', note: 'Out of 2700' }, { value: '1920', label: '2026 Median', note: 'Mean 1918' }, { value: '2250', label: 'Top 10% From', note: '90th Percentile' }, { value: 'Band ' + st.sjt, label: 'Your SJT Band', note: SJT[st.sjt] } ],
 barsTitle: 'Where You Sit', bars: ok ? [ { label: 'You', value: String(u), bar: H.barStyle(u - 900, 1800, '#4f46e5') }, { label: 'Median', value: '1920', bar: H.barStyle(1020, 1800, '#c9c3ec') }, { label: '90th Percentile', value: '2250', bar: H.barStyle(1350, 1800, '#c9c3ec') } ] : [],
 rows: [ { a: 'How Does ' + sch.split(' (')[0] + ' Use the UCAT?', n: 'A Threshold, a Score, or Alongside Other Factors', b: 'Check' }, { a: 'Grades & GCSEs Needed', n: 'Including Subjects & Any GCSE Scoring', b: 'Check' }, { a: 'Interview Style', n: 'MMI or Panel, & What It Tests', b: 'Check' }, { a: 'Work Experience', n: EXP[st.exp], b: 'Plan' } ],
 listTitle: 'Your Next Steps', list: [ 'Read ' + sch.split(' (')[0] + '’s Admissions Policy Before Choosing.', 'Use Your 4 Medicine Choices on Schools That Value Your Strengths.', 'Use Your 5th UCAS Choice as a Back-Up Course.' ] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "UCAT 2026 Test Statistics (42,359 Tests to 24 September 2026); Medical Schools Council Course List." + ' Checked ' + CHECKED + '.';
return out;
}
}
