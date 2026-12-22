import json, sys
sys.path.insert(0,'/home/claude/build/tools')
from tc import tc
d=json.load(open('/home/claude/build/tools/med2027.json'))
slug={(p['institution_name'],p['ucas_code']):p['institution_slug'] for p in d['programmes']}
SHORT=lambda n:n.replace('University of ','').replace(' University','').replace('The ','').replace(' School of Medicine','')
T=[]
for t in d['ucat_threshold_history']:
    if t['score_scale']!=2700: continue   # older /3600 scores aren't comparable
    s=slug.get((t['institution'],t['ucas_code']))
    T.append(dict(i=SHORT(t['institution']),u=t['ucas_code'],g=tc(t['applicant_group']),s=t['score'],
      k='now' if t['entry_year']==2027 else 'past',
      sj='' if (t['sjt_rule'] or 'None').startswith(('None','See ')) else tc(t['sjt_rule'].replace(' per MSC wording','').replace(' in current published policy','')),
      h=f"/ucat/medical-schools/{s}-{t['ucas_code'].lower()}" if s else '/ucat'))
spec=dict(comp='Ucat', slug='ucat', group='Medicine', crumb='UCAT Guide',
 h1=('UCAT Guide: ','How Do UK Medical Schools Use Your Score?'), sub='Where Your Score Sits in 2026, & Which Schools Publish a Minimum for 2027 Entry.',
 badges=['Official UCAT 2026 Data'], note='Past Thresholds Change Every Year. They Are Not Cut-Offs for 2027 Entry.',
 step1='Your Score', step2='Your UCAT Against Published Minimums',
 fields=[dict(k='ucat', type='number', label='UCAT Cognitive Total (900–2700)', ph='e.g. 2050'),
  dict(k='sjt', type='chips', label='SJT Band', opts=[['1','Band 1'],['2','Band 2'],['3','Band 3'],['4','Band 4']]),
  dict(k='show', type='chips', label='Show', opts=[['now','2027 Published Minimums'],['past','Past Thresholds (2026 Entry)']])],
 init={'ucat':2050,'sjt':'2','show':'now'},
 compute='const T = '+json.dumps(T,ensure_ascii=False)+r''';
const D = [[10,1590],[20,1700],[30,1780],[40,1850],[50,1920],[60,1980],[70,2050],[80,2140],[90,2250]];
const u = Number(st.ucat); const ok = u >= 900 && u <= 2700;
let place = 'Enter Your UCAT Total';
if (ok) { if (u < 1590) place = 'Below the 10th Percentile'; else if (u >= 2250) place = 'Top 10% of 2026 Test Takers'; else { const i = D.findIndex((x, j) => u >= x[1] && (j === D.length - 1 || u < D[j + 1][1])); place = 'Between the ' + D[i][0] + 'th & ' + (D[i][0] + 10) + 'th Percentile'; } }
const sjt4 = st.sjt === '4';
const L = T.filter(t => t.k === st.show);
return { title: place, lead: ok ? 'Compared With 42,359 UCAT Tests Sat in 2026.' : '',
 stats: [ { value: ok ? String(u) : '—', label: 'Your Total', note: 'Out of 2700' }, { value: '1920', label: '2026 Median', note: 'Mean 1918' } ],
 rows: L.map(t => { const meets = ok && u >= t.s && !(sjt4 && /Band 4|Band 3|Band 1 or 2/i.test(t.sj)) && !(st.sjt === '3' && /Band 1 or 2/i.test(t.sj));
   return { a: t.i + ' (' + t.u + ') · ' + t.g, n: (t.k === 'now' ? 'Published Minimum: ' : 'Past Threshold: ') + t.s + (t.sj ? ' · SJT: ' + t.sj : ''), b: !ok ? '—' : meets ? (t.k === 'now' ? 'Meets Minimum' : 'Above Past Threshold') : 'Below', band: !ok ? '' : meets ? 'Strong' : 'Reach', h: t.h }; }),
 listTitle: 'How Schools Use the UCAT', list: [ 'Most Schools Rank Applicants by UCAT, With No Fixed Cut-Off.', 'A Few Publish a Minimum Score or SJT Band.', 'Past Thresholds Move Each Year With the Applicant Pool.', 'Apply Where Your Score Is Strongest, Not Just Where You Like.' ] };
''',
 source='UCAT 2026 Test Statistics (42,359 Tests); Published UCAT Minimums & Thresholds From Each University. Checked 19 September 2026.',
 sourceShort='The Official UCAT 2026 Statistics & Each University’s Own Published Policy.',
 next=('Free · Next Guide','UK Medical Schools Guide','Every Medicine Course With Its Test & Interview Format.','/medical-schools','Browse the Guide'), nextTitle='Choose Where Your UCAT Counts Most',
 prog=('UEP','Build a Medicine Application That Stands Out.','UEP Helps With Strategy, Work Experience & Interview Practice.'),
 related=[('Medicine Planner','Your UCAT in the 2026 Cohort','/medicine-chances'),('UCAT Cut-Offs','Past Thresholds by School','/ucat/cut-offs'),('Oxbridge Medicine','Medicine at Oxford & Cambridge','/oxbridge-medicine')],
 faq=[('What Is a Good UCAT Score in 2026?','The 2026 Median Was 1920 & the Top 10% Scored 2250 or More, From 42,359 Tests.'),
  ('Do Medical Schools Have UCAT Cut-Offs?','Most Rank Applicants Instead. A Few Publish a Minimum Score, Shown Here for 2027 Entry.'),
  ('Are Last Year’s Thresholds This Year’s Cut-Offs?','No. They Depend on Each Year’s Applicants & Places, So Treat Them as Guides Only.'),
  ('Why Can’t I Compare Old UCAT Scores?','Since 2025 the UCAT Is Scored Out of 2700, Not 3600, After Abstract Reasoning Was Removed.'),
  ('Does the SJT Band Matter?','At Some Schools. Several Don’t Consider Band 4, & Some Need Band 1 or 2.')],
 cta='Not Sure Where to Apply With Your UCAT?',
 meta=('UCAT Guide 2027 · How UK Medical Schools Use Your UCAT Score · Lurnable','See where your UCAT total sits among 42,359 tests in 2026 (median 1920), which medical schools publish a minimum score for 2027 entry, and past thresholds. Free.'))
