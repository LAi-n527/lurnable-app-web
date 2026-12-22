import json
d=json.load(open('/home/claude/build/tools/subjects.json'))
Q=[['gcse','GCSE'],['igcse','IGCSE'],['alevels','A-Level'],['ib','IB'],['ap','AP'],['cbse','CBSE / ISC']]
opts=[]; cat={}
for q,_ in Q:
    for s in d['S'][q]: opts.append([s['id'],s['name'],q]); cat[s['id']]=s['category']
D=[dict(n=x['name'],rc=x['requiredCategories'],rs=x.get('requiredSubjects'),b=x.get('boostedBy') or [],u=x['topUnis'][:4],c=x['careers'][:4]) for x in d['D']]
spec=dict(comp='SubjectBuilder', slug='subject-builder', group='Careers & Subjects', crumb='Subject Builder',
 h1=('Subject Builder: ','Which Degrees Do My Subjects Lead To?'), sub='Pick Your Subjects. See Which Degree Areas They Open, & How Well They Fit.',
 badges=['6 Qualification Systems'], note='A Good Match Isn’t the Same as Meeting Entry Requirements. Check Each Course.',
 step1='Your Subjects', step2='Degree Areas',
 fields=[dict(k='q', type='chips', label='Qualification', opts=Q),
  dict(k='sel', type='multi', label='Your Subjects (Pick All You Take)', filterBy='q', opts=opts)],
 init={'q':'alevels','sel':[]},
 compute='const D = '+json.dumps(D)+'; const CAT = '+json.dumps(cat)+r''';
const sel = new Set(st.sel || []); const cats = new Set([...sel].map(s => CAT[s]));
if (!sel.size) return { title: 'Pick Your Subjects', lead: 'Choose Every Subject You Take or Plan to Take.' };
const R = D.map(x => { if (!x.rc.some(c => cats.has(c))) return null; let s = 40; if (x.rs) s += x.rs.some(r => sel.has(r)) ? 40 : -15; else s += 20; s += x.b.filter(b => sel.has(b)).length * 10;
  return s >= 35 ? { x, s, band: s >= 80 ? 'Strong' : s >= 55 ? 'Possible' : 'Reach' } : null; }).filter(Boolean).sort((a, b) => b.s - a.s);
return { title: R.length + ' Degree Areas', lead: R.length ? 'Strong: Your Subjects Fit Well. Possible: Worth Checking. Reach: Usually Needs Another Subject.' : 'Add More Subjects to See Matches.',
 rows: R.map(r => ({ a: r.x.n, n: 'Careers: ' + r.x.c.join(', '), band: r.band, b: r.band === 'Strong' ? 'Strong Fit' : r.band === 'Possible' ? 'Possible' : 'Needs Another Subject' })) };
''',
 source='Lurnable’s Subject-to-Degree Map, Based on Common University Entry Requirements.',
 sourceShort='Lurnable’s Map of Common Entry Requirements. Each University Sets Its Own: Check Course Pages.',
 next=('Free · Next Tool','Post-GCSE Pathways','What Comes After GCSEs?','/post-gcse','Take the Quiz'), nextTitle='Choose Subjects With Confidence',
 prog=('UCP','Choose Subjects That Fit, With an Advisor.','UCP Helps You Choose Subjects & a Direction With Confidence.'),
 related=[('Career Draft','Which Career Type Am I?','/career-draft'),('UCAS Points Calculator','Turn Grades Into Points','/ucas-points-calculator'),('Ambition Engine','How Do I Get There?','/ambition-engine')],
 faq=[('Does a Strong Fit Mean I Meet the Entry Requirements?','No. It Means Your Subjects Suit the Area. Each Course Sets Its Own Requirements.'),
  ('Which Subjects Keep the Most Options Open?','Maths & at Least One Science Open the Widest Range of Degrees.'),
  ('My Subject Isn’t Listed.','Pick the Closest One, or Ask Us.'),
  ('Does It Work for IB, AP & Indian Boards?','Yes: GCSE, IGCSE, A-Level, IB, AP & CBSE / ISC.')],
 cta='Choosing Your Subjects?',
 meta=('Subject Builder · Which Degrees Do My GCSE, A-Level or IB Subjects Lead To? · Lurnable','Pick your GCSE, A-level, IB, AP or CBSE subjects and see which degree areas they open, with careers for each. Free, no sign-up.'))
