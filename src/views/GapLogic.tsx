// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = {"stage": "alevel", "track": "earn", "worry": "money"}; }
renderVals() {
const st = this.state;
const CHECKED = '22 Dec 2026';
const F = [{"k": "stage", "type": "chips", "label": "Where Are You?", "opts": [["gcse", "After GCSEs"], ["alevel", "After A-Levels or IB"], ["uni", "After University"]]}, {"k": "track", "type": "select", "label": "What Would You Do?", "opts": [["explore", "Explore & Travel"], ["builder", "Build Something"], ["earn", "Work & Earn"], ["volunteer", "Volunteer"], ["study", "Study & Upskill"], ["nomad", "Remote Work & Travel"], ["purpose", "Time to Reset"], ["creative", "Creative & Portfolio Year"]]}, {"k": "worry", "type": "chips", "label": "Your Biggest Worry", "opts": [["momentum", "Falling Behind"], ["money", "Money"], ["uni", "What Universities Think"], ["family", "Family Pressure"], ["direction", "No Clear Plan"]]}];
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
const TR = {"explore": ["Explore & Travel", "A Planned Trip Can Build Confidence & Independence.", ["Months 1\u20133: Work & Save, & Plan Your Route.", "Months 4\u20138: Travel With a Clear Purpose, Like Language or Volunteering.", "Months 9\u201312: Reflect, Then Prepare for Your Next Step."]], "builder": ["Build Something", "A Project Lets You Test an Idea & Show What You Can Do.", ["Months 1\u20133: Pick One Project & a Clear Goal.", "Months 4\u20138: Build, Share & Get Feedback.", "Months 9\u201312: Write Up What You Learned."]], "earn": ["Work & Earn", "Paid Work Builds Savings, Skills & References.", ["Months 1\u20133: Find a Job Linked to What You Might Study.", "Months 4\u20138: Take On More Responsibility.", "Months 9\u201312: Save for Your Next Step."]], "volunteer": ["Volunteer", "Volunteering Can Be Purposeful if the Role Is Real & Well Run.", ["Months 1\u20133: Compare Roles, Costs & Safeguarding.", "Months 4\u20138: Volunteer, Ideally Close to Your Interests.", "Months 9\u201312: Record the Impact You Made."]], "study": ["Study & Upskill", "A Focused Learning Year Can Fill a Gap or Prepare for a Test.", ["Months 1\u20133: Set One Clear Learning Goal.", "Months 4\u20138: Take a Course, Resit or Prepare for a Test.", "Months 9\u201312: Apply With Your New Results."]], "nomad": ["Remote Work & Travel", "Possible for Some, but Check Visas & Tax First.", ["Months 1\u20133: Build an Online Skill & First Clients.", "Months 4\u20138: Travel Only Where Your Visa Allows Work.", "Months 9\u201312: Review Your Earnings & Plans."]], "purpose": ["Time to Reset", "Time to Step Back Can Help You Choose Well.", ["Months 1\u20133: Rest, Then Try Short Work or Volunteering.", "Months 4\u20138: Talk to People in Jobs You\u2019re Curious About.", "Months 9\u201312: Choose Your Next Step."]], "creative": ["Creative & Portfolio Year", "A Portfolio Year Helps for Art, Design, Music & Film Courses.", ["Months 1\u20133: Set a Portfolio Goal & Deadlines.", "Months 4\u20138: Make Work & Get Feedback.", "Months 9\u201312: Finish & Present Your Portfolio."]]}; const ST = {"gcse": "In England, You Must Stay in Education or Training Until 18. Part-Time Study With 20+ Hours of Work or Volunteering Counts.", "alevel": "Apply Through UCAS Before or During Your Gap Year. You Can Ask for Deferred Entry to Start a Year Later.", "uni": "Graduate Jobs & Courses Usually Welcome a Gap Year if You Can Explain What You Did."}; const CO = {"momentum": "Keep One Learning Habit Going: a Course, Reading or Project.", "money": "Mix Paid Work With Your Plans. Many Gap Years Pay for Themselves.", "uni": "Universities Value a Gap Year You Can Explain Clearly.", "family": "Share a Written Plan With Dates. It Answers Most Worries.", "direction": "Start With Paid Work, Then Add One Thing You\u2019re Curious About."};
const t = TR[st.track];
return { title: t[0], lead: t[1], rows: [ { a: 'Before You Start', b: ST[st.stage], bs: 'font-weight:600;flex:1 1 260px' }, { a: 'Your Worry', b: CO[st.worry], bs: 'font-weight:600;flex:1 1 260px' } ], listTitle: 'Your Year, Month by Month', list: t[2] };

})(st, H);
s.hasBand = !!s.band; if (s.band && !s.bandStyle) s.bandStyle = bandStyle(s.band);
s.hasLead = !!s.lead; s.hasStats = !!(s.stats && s.stats.length); s.hasBars = !!(s.bars && s.bars.length);
s.hasRows = !!(s.rows && s.rows.length); s.hasList = !!(s.list && s.list.length);
(s.rows || []).forEach(r => { if (!r.bs) r.bs = r.band ? bandStyle(r.band) : 'font-weight:800'; if (r.band && !r.b) r.b = r.band; if (!r.n) r.n = ''; });
out.s = s;
out.source = 'Sources: ' + "Lurnable Advisors; GOV.UK (Staying in Education or Training Until 18); UCAS (Deferred Entry)." + ' Checked ' + CHECKED + '.';
return out;
}
}
