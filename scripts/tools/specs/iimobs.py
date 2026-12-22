import json
d=json.load(open('/home/claude/build/tools/data2.json'))['IM']
P=[dict(i=p['iim'],p=p['programme'],du=p.get('duration',''),e=p.get('entrance',''),s=p.get('status_2027',''),el=(p.get('eligibility') or '')[:120],w=p.get('weightage','')) for p in d['IIM_PROGRAMMES']]
ents=sorted({p['e'] for p in P})
spec=dict(comp='IimObservatory', slug='iim-observatory', group='India Entrance & Admissions', crumb='IIM Observatory',
 h1=('IIM Observatory: ','How Do IIM Undergraduate Routes Compare?'), sub=str(len(P))+' IIM Undergraduate Programmes, Their Entrance Tests & 2027 Status.',
 badges=['Official IIM Pages'], note='Admission Rules Change Each Cycle. Check the IIM’s Own Page Before Applying.',
 step1='Filter', step2='Undergraduate Routes',
 fields=[dict(k='ent', type='select', label='Entrance Route', opts=[['all','All Routes']]+[[e,e] for e in ents])],
 init={'ent':'all'},
 compute='const P = '+json.dumps(P)+r''';
const L = P.filter(p => st.ent === 'all' || p.e === st.ent);
return { title: L.length + ' Programmes', lead: 'Each Route Lists Its Entrance Test, Length & Latest 2027 Status.',
 rows: L.map(p => ({ a: p.p, n: p.i + ' · ' + p.du + ' · ' + p.e, b: p.s ? p.s.split(' — ')[0] : 'Check IIM Page', bs: 'font-weight:700;flex:1 1 200px' })) };
''',
 source='Each IIM’s Official Undergraduate Admission Pages, Compiled by Lurnable.',
 sourceShort='Each IIM’s Own Undergraduate Admission Pages, Compiled by Lurnable.',
 next=('Free · Next Guide','Entrance Exams Guide','Key Dates for IPMAT, JIPMAT & More.','/entrance-exams','Open the Guide'), nextTitle='Plan Your Route Into an IIM',
 prog=('UEP','Choose the Right Route, With an Advisor.','UEP Helps You Compare IIM, University & Abroad Options.'),
 related=[('IIM Predictor','Possible IIM Routes','/iim-predictor'),('CUET Hub','Courses Through CUET','/cuet'),('India Career ROI','Is It Worth the Cost?','/india-roi')],
 faq=[('Can I Join an IIM After Class XII?','Yes. Several IIMs Run Undergraduate Programmes, Mostly Through IPMAT, JIPMAT or Their Own Tests.'),
  ('Which Test Should I Take?','IPMAT Indore Opens the Most IIMs. Check Which Test Each Programme Uses.'),
  ('Do All IIMs Interview?','Not All. Some Select on Test & School Marks Alone.'),
  ('How Current Is This?','Compiled From Each IIM’s Official Page. Rules Change Each Cycle, So Always Check.')],
 cta='Thinking About an IIM After School?',
 meta=('IIM Undergraduate Programmes 2027 · IPM, BBA & BSc Routes Compared · Lurnable','Compare IIM undergraduate programmes after Class XII: IPM, BMS, BBA and BSc routes, their entrance tests (IPMAT, JIPMAT, JEE) and 2027 status. Free.'))
