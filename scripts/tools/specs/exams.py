import json
d=json.load(open('/home/claude/build/tools/exams.json'))
def area(c):
    for k,v in [('Engineering','eng'),('Medical','med'),('Law','law'),('Management','mgmt'),('Design','design')]:
        if c.startswith(k): return v
    return 'other'
E=[dict(c=e['examCode'],n=e.get('shortName') or e['examName'],f=e['examName'],b=e.get('conductingBody',''),a=area(e['category']),l=e.get('level','national'),el=(e.get('eligibility') or '')[:110],fee=e.get('examFee') or '',u=e.get('officialSiteUrl') or '') for e in d['E']]
TY={'reg_open':'Registration Opens','reg_close':'Registration Closes','exam':'Exam','exam_date':'Exam','results':'Results','admit_card':'Admit Card','counselling':'Counselling'}
D={}
for x in d['D']: D.setdefault(x['examCode'],[]).append([x['deadlineDate'],TY.get(x['deadlineType'],x['deadlineType'].replace('_',' ').title()),1 if x.get('isConfirmed') else 0])
spec=dict(comp='Exams', slug='entrance-exams', checked='2 Jan 2027', group='India Entrance & Admissions', crumb='Entrance Exams Guide',
 h1=('Entrance Exams Guide: ','Which Exams Should I Know About?'), sub=str(len(E))+' Exams in India & Abroad, With the Next Key Date for Each.',
 badges=['2027 Cycle'], note='Dates Marked Expected Aren’t Confirmed Yet. Always Check the Official Website.',
 step1='Filter', step2='Exams to Know',
 fields=[dict(k='area', type='chips', label='Subject Area', opts=[['eng','Engineering'],['med','Medicine'],['law','Law'],['mgmt','Management'],['design','Design'],['other','Other']]),
  dict(k='lvl', type='chips', label='Level', opts=[['all','All'],['national','National'],['state','State'],['international','International']])],
 init={'area':'eng','lvl':'all'},
 compute='const E = '+json.dumps(E)+'; const D = '+json.dumps(D)+r''';
const today = new Date().toISOString().slice(0, 10);
const fmt = (s) => new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const L = E.filter(e => e.a === st.area && (st.lvl === 'all' || e.l === st.lvl));
const rows = L.map(e => { const nx = (D[e.c] || []).filter(x => x[0] >= today).sort()[0];
  return { a: e.n, n: e.b + (e.el ? ' · ' + e.el : ''), b: nx ? nx[1] + ': ' + fmt(nx[0]) + (nx[2] ? '' : ' (Expected)') : 'Check Official Site', bs: nx ? (nx[2] ? H.bandStyle('Strong') : H.bandStyle('Possible')) : 'font-weight:700;color:#6b6690' }; });
return { title: L.length + ' Exams', lead: L.length ? 'Sorted by Exam. Green Dates Are Confirmed; Amber Dates Are Expected.' : 'No Exams Match. Try Another Filter.', rows };
''',
 source='Official Exam Websites, as Recorded by Lurnable; Dates for the 2027 Cycle.',
 sourceShort='Each Exam’s Official Website, Recorded by Lurnable. Dates Change, So Always Check the Official Site.',
 next=('Free · Next Tool','IIT Predictor','Which IIT Could I Get?','/iit-predictor','Open the Tool'), nextTitle='Plan Your Exam Year',
 prog=('UEP','Plan Exams & Applications, With an Advisor.','UEP Helps You Pick the Right Exams & Build Strong Applications.'),
 related=[('CUET Hub','Courses Through CUET','/cuet'),('IIM Predictor','Possible IIM Routes','/iim-predictor'),('Country Map','Study Abroad Options','/where-to-study')],
 faq=[('Which Exams Matter Most for Engineering in India?','JEE Main & JEE Advanced for IITs & NITs, Plus State Exams & University Tests Like BITSAT.'),
  ('What Does Expected Mean?','The Date Is Based on Previous Years & Isn’t Confirmed Yet.'),
  ('Are the Fees Current?','Fees Change Each Cycle. Check the Official Website Before You Pay.'),
  ('Do You Cover Exams Abroad?','Yes: SAT, UCAT, IELTS, TOEFL & More Under Other & Medicine.')],
 cta='Not Sure Which Exams to Take?',
 meta=('Entrance Exams Guide 2027 · Key Dates for JEE, NEET, CUET, CLAT, IPMAT & More · Lurnable','Find the entrance exams that matter for engineering, medicine, law, management and design in India and abroad, with the next key date for each in the 2027 cycle. Free.'))
