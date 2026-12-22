import json, sys
sys.path.insert(0,'/home/claude/build/tools')
from tc import tc
d=json.load(open('/home/claude/build/tools/med2027.json'))
G={}
for p in d['programmes']:
    if p['institution_name'] in ('University of Oxford','University of Cambridge'):
        G[(p['institution_name'].split()[-1],p['ucas_code'])]=dict(c=p['course_title'],y=p['duration_years'],use=tc(p['test_usage_summary'].rstrip('.')),
            sj=tc((p['sjt_rule'] or 'Not Stated').rstrip('.')),iv=tc(p['interview_method']).replace('/online','/Online'),h=p['canonical_url'].replace('https://lurnable.app',''))
spec=dict(comp='OxbridgeMed', slug='oxbridge-medicine', group='Medicine', crumb='Oxbridge Medicine',
 h1=('Oxford vs Cambridge Medicine: ','Which Suits You?'), sub='The Two Courses Side by Side: Length, UCAT Use, Interviews & Published Admission Rates.',
 badges=['Official Oxford & Cambridge Figures'], note='You Can Apply to Oxford or Cambridge, Not Both, in the Same Year.',
 step1='Choose', step2='Oxford & Cambridge Side by Side',
 fields=[dict(k='route', type='chips', label='Route', opts=[['A100','Standard Entry (A100)'],['A101','Graduate Entry (A101)']]),
  dict(k='pref', type='chips', label='What Matters Most to You?', opts=[['ucat','A Strong UCAT'],['gcse','A Strong GCSE Record'],['odds','Higher Admission Rate'],['unsure','Not Sure Yet']])],
 init={'route':'A100','pref':'unsure'},
 compute='const G = '+json.dumps({f'{k[0]}|{k[1]}':v for k,v in G.items()},ensure_ascii=False)+r''';
const o = G['Oxford|' + st.route], c = G['Cambridge|' + st.route];
const std = st.route === 'A100';
const lean = { ucat: ['Look Closely at Oxford', 'Oxford Weighs Your UCAT Heavily, 50:50 With Your GCSEs, for Shortlisting.'],
  gcse: ['Both Value Strong GCSEs', 'Oxford Scores GCSEs in Context; Cambridge Reads Your Whole Academic Record.'],
  odds: ['Cambridge Has the Higher Published Rate', 'Cambridge: 20% Offer Rate (2025). Oxford: 11% Success Rate (3-Year Average).'],
  unsure: ['Compare Both Below', 'Look at How Each Uses the UCAT, & Which Interview Style Suits You.'] }[st.pref];
return { title: lean[0], lead: lean[1],
 stats: std ? [ { value: '11%', label: 'Oxford Success Rate', note: '3-Year Average' }, { value: '20%', label: 'Cambridge Offer Rate', note: '307 Offers, 1,530 Applications (2025)' } ] : [],
 rows: [
  { a: 'Course', n: 'Oxford · Cambridge', b: o.c + ' · ' + c.c, bs: 'font-weight:700;flex:1 1 220px' },
  { a: 'Length', n: 'Oxford · Cambridge', b: o.y + ' Years · ' + c.y + ' Years', bs: 'font-weight:700' },
  { a: 'Oxford: How the UCAT Is Used', n: o.use, b: 'UCAT', h: o.h },
  { a: 'Cambridge: How the UCAT Is Used', n: c.use, b: 'UCAT', h: c.h },
  { a: 'SJT', n: 'Oxford: ' + o.sj + ' · Cambridge: ' + c.sj, b: '' },
  { a: 'Interview', n: 'Oxford: ' + o.iv + ' · Cambridge: ' + c.iv, b: '' } ].concat(std ? [ { a: 'Typical Offer (A-Levels)', n: 'Oxford · Cambridge', b: 'A*AA · A*A*A', bs: 'font-weight:700' } ] : []),
 listTitle: 'Before You Choose', list: [ 'You Can Apply to Only One of Oxford or Cambridge Each Year.', 'Use Your Other 3 Medicine Choices Where Your UCAT Is Strongest.', 'Both Are Collegiate: Choose a College or Make an Open Application.', 'Both Teach Science First, Then Clinical Years.' ] };
''',
 source='Oxford & Cambridge Admissions Statistics; Medical Schools Council 2027 Course List. Checked December 2026.',
 sourceShort='Oxford & Cambridge’s Own Admissions Figures & the Medical Schools Council Course List.',
 next=('Free · Next Tool','Cambridge College Selector','Find the Colleges That Suit You.','/cambridge-college-selector','Find My College'), nextTitle='Plan Your Oxbridge Medicine Application',
 prog=('UEP','Prepare for Oxbridge Medicine With an Advisor.','UEP Covers Strategy, Supercurriculars & Interview Practice.'),
 related=[('UCAT Guide','How Schools Use the UCAT','/ucat'),('Medical Schools','Every UK Medicine Course','/medical-schools'),('Oxford Calculator','Oxford Admissions Calculator','/oxford-calculator')],
 faq=[('Can I Apply to Both Oxford & Cambridge for Medicine?','No. You Can Apply to One of Them in the Same Admissions Year.'),
  ('Which Admissions Test Do Oxford & Cambridge Use for Medicine?','Both Use the UCAT for 2027 Entry. The BMAT No Longer Runs.'),
  ('Is Cambridge Medicine Easier to Get Into Than Oxford?','Cambridge’s Published Offer Rate Is Higher (20% in 2025 vs Oxford’s 11% 3-Year Success Rate), but Each Counts Applicants Differently.'),
  ('How Long Is Medicine at Oxford & Cambridge?','6 Years for Standard Entry, Including a Science Degree. Graduate Entry Is 4 Years.'),
  ('What Are the Interviews Like?','Oxford Uses Online Panel Interviews. Cambridge Uses Panel Interviews, In Person or Online.')],
 cta='Aiming for Oxbridge Medicine?',
 meta=('Oxford vs Cambridge Medicine 2027 · UCAT, Interviews & Admission Rates · Lurnable','Compare Oxford and Cambridge Medicine for 2027 entry: course length, how each uses the UCAT, interview format, typical offers and published admission rates (Oxford 11%, Cambridge 20%). Free.'))
