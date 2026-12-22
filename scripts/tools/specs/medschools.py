import json, sys
sys.path.insert(0,'/home/claude/build/tools')
from tc import tc
d=json.load(open('/home/claude/build/tools/med2027.json'))
ROUTE={'Standard Entry':'Standard Entry','Graduate Entry':'Graduate Entry','Gateway/Foundation':'Gateway & Foundation'}
def tests(t):
    t=t.replace('None / progression-specific / not stated','Not Stated').replace('UCAT (progression)','UCAT')
    return ' & '.join(x.strip() for x in t.split('|'))
P=[dict(i=p['institution_name'],c=p['course_title'],u=p['ucas_code'] or '',ci=p['city'],na=p['nation'],y=p['duration_years'],
        r=ROUTE.get(p['programme_type'],'Other Routes'),t=tests(p['admission_tests']),iv=tc(p['interview_method']),
        h=p['canonical_url'].replace('https://lurnable.app','')) for p in d['programmes']]
P.sort(key=lambda p:(p['i'].replace('University of ','').replace('The ',''),p['u']))
NI=len({p['i'] for p in P})
spec=dict(comp='MedSchools', slug='medical-schools', group='Medicine', crumb='UK Medical Schools Guide',
 h1=('UK Medical Schools 2027: ','Every Course in One Place'), sub=f'{len(P)} Medicine Courses at {NI} Universities: Route, Length, Admissions Test & Interview Format.',
 badges=['Medical Schools Council 2027 List'], note='Entry Rules Change Each Cycle. Confirm Grades, Fees & Eligibility on Each University’s Own Page.',
 step1='Filter', step2='Medicine Courses for 2027 Entry',
 fields=[dict(k='nation', type='chips', label='Where?', opts=[['all','All UK'],['England','England'],['Scotland','Scotland'],['Wales','Wales'],['Northern Ireland','Northern Ireland']]),
  dict(k='route', type='chips', label='Route', opts=[['all','All Routes'],['Standard Entry','Standard Entry'],['Graduate Entry','Graduate Entry'],['Gateway & Foundation','Gateway & Foundation'],['Other Routes','Other Routes']]),
  dict(k='test', type='chips', label='Admissions Test', opts=[['all','Any'],['UCAT','UCAT'],['GAMSAT','GAMSAT']])],
 init={'nation':'all','route':'Standard Entry','test':'all'},
 compute='const P = '+json.dumps(P,ensure_ascii=False)+r''';
const L = P.filter(p => (st.nation === 'all' || p.na === st.nation) && (st.route === 'all' || p.r === st.route) && (st.test === 'all' || p.t.indexOf(st.test) >= 0));
const lon = L.filter(p => p.y >= 6).length;
return { title: L.length + (L.length === 1 ? ' Course' : ' Courses'), lead: L.length ? 'Open a Course for Its Test Policy, Interview Format & Official Links.' : 'No Courses Match. Try Another Filter.',
 stats: [ { value: String(new Set(L.map(p => p.i)).size), label: 'Universities', note: 'In This List' }, { value: String(lon), label: '6-Year Courses', note: 'Often Include a Foundation Year or Extra Degree' } ],
 rows: L.map(p => ({ a: p.i + ' · ' + p.c, n: p.ci + ' · ' + p.y + ' Years · ' + p.t + ' · ' + p.iv, b: p.u, h: p.h })) };
''',
 source='Medical Schools Council Course List for Autumn 2027 Entry; UCAT Consortium 2026 Course Table. Checked 19 September 2026.',
 sourceShort='The Medical Schools Council’s 2027 Course List & the UCAT Consortium’s Course Table.',
 next=('Free · Next Tool','Medicine Application Planner','See Where Your UCAT Sits in the 2026 Cohort.','/medicine-chances','Plan My Application'), nextTitle='Turn Your Shortlist Into a Stronger Application',
 prog=('UEP','Build a Medicine Application That Stands Out.','UEP Helps With Work Experience, Reflection & Interview Practice.'),
 related=[('UCAT Guide','How Schools Use the UCAT','/ucat'),('Oxbridge Medicine','Medicine at Oxford & Cambridge','/oxbridge-medicine'),('Student Finance','What You Can Borrow','/student-finance-calculator')],
 faq=[('How Many Medical Schools Are in the UK?',f'This Guide Lists {len(P)} Medicine Courses at {NI} Universities for 2027 Entry, From the Medical Schools Council List.'),
  ('How Many Medicine Choices Can I Make on UCAS?','Up to Four Medicine Courses, Plus One Back-Up Course of Your Choice.'),
  ('What Is the Difference Between Standard & Graduate Entry?','Standard Entry Is for School Leavers (5–6 Years). Graduate Entry Is a Faster Course (Usually 4 Years) for Those With a Degree.'),
  ('What Is a Gateway or Foundation Year?','An Extra Year Before the Main Course, Usually for Students Who Meet Widening Access Criteria.'),
  ('Does This Show Grade Requirements & Fees?','No. These Change Each Year & Vary by Applicant, So Always Check Each University’s Own Page.')],
 cta='Planning a Medicine Application?',
 meta=('UK Medical Schools 2027 · Every Medicine Course, Test & Interview Format · Lurnable',f'All {len(P)} UK medicine courses for 2027 entry at {NI} universities: standard, graduate and gateway routes, course length, UCAT or GAMSAT, and interview format. Free.'))
