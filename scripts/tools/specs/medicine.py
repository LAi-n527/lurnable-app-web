SCH="Oxford (BM BCh)|England;Cambridge (MB BChir)|England;Imperial College London (MBBS)|England;UCL (MBBS)|England;King's College London (MBBS)|England;Edinburgh (MBChB)|Scotland;Manchester (MBChB)|England;Bristol (MBChB)|England;Nottingham (BMBS)|England;Southampton (BM BS)|England;Birmingham (MBChB)|England;Sheffield (MBChB)|England;Cardiff (MBBCh)|Wales;Leeds (MBChB)|England;Newcastle (MBBS)|England;Liverpool (MBChB)|England;Glasgow (MBChB)|Scotland;St Andrews (Preclinical)|Scotland;Queen Mary (MBBS)|England;St George's (MBBS)|England;Dundee (MBChB)|Scotland;Aberdeen (MBChB)|Scotland;Hull York Medical School|England;Brighton & Sussex Medical School|England;Keele (MBChB)|England;Leicester (MBChB)|England;Norwich Medical School (MBBS)|England;Queen's University Belfast|Northern Ireland;Ulster University (MBBCh)|Northern Ireland;Exeter (BMBS)|England;Plymouth (BMBS)|England;Aston (MBChB)|England;Lancaster (MBBS)|England;Lincoln (BM)|England;UCLan (MBChB)|England;Sunderland (MBChB)|England;Anglia Ruskin (MBChB)|England;Edge Hill (MBChB)|England;Kent & Medway (MBBS)|England;Chester (MBChB)|England;Liverpool John Moores (MBChB)|England;Buckingham (MBChB)|England;Suffolk (BM)|England"
S=[x.split('|') for x in SCH.split(';')]
spec=dict(comp='Medicine', slug='medicine-chances', group='Medicine', crumb='Medicine Application Planner',
 h1=('Make Your Medicine ','Application Plan Clearer'), sub='See Where Your UCAT Sits in the 2026 Cohort, Then What to Check for Each Medical School.',
 badges=['Official UCAT 2026 Data'], note='Not an Offer Prediction. Each Medical School Uses the UCAT Differently.',
 step1='Your Details', step2='Your UCAT & the 2026 Test Cohort',
 fields=[dict(k='ucat', type='number', label='UCAT Cognitive Total (900–2700)', ph='e.g. 2050'),
  dict(k='sjt', type='chips', label='SJT Band', opts=[['1','Band 1'],['2','Band 2'],['3','Band 3'],['4','Band 4']]),
  dict(k='region', type='chips', label='Where Do You Want to Study?', opts=[['England','England'],['Scotland','Scotland'],['Wales','Wales'],['Northern Ireland','Northern Ireland']]),
  dict(k='school', type='select', label='Medical School', filterBy='region', opts=[[n,n,r] for n,r in S]),
  dict(k='exp', type='chips', label='Work Experience', opts=[['ready','Ready to Reflect On'],['some','Some, Building Reflection'],['none','Not Arranged Yet']])],
 init={'ucat':2050,'sjt':'2','region':'England','school':'Imperial College London (MBBS)','exp':'some'},
 compute=r'''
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
''',
 source='UCAT 2026 Test Statistics (42,359 Tests to 24 September 2026); Medical Schools Council Course List.',
 sourceShort='The Official UCAT 2026 Test Statistics. Each Medical School Publishes Its Own Selection Policy.',
 next=('Free · Next Guide','UK Medical Schools Guide','Browse Every Listed Course, Then Confirm Details on Each University’s Site.','/medical-schools','Browse the Guide'), nextTitle='Turn Your Plan Into a Stronger Application',
 prog=('UEP','Scores Get You Considered. Your Story Gets You Chosen.','UEP Builds a Signature Project & an Application That Sounds Like You.'),
 related=[('UCAT Guide','How Schools Use the UCAT','/ucat'),('Oxbridge Medicine','Medicine at Oxford & Cambridge','/oxbridge-medicine'),('Student Finance','What You Can Borrow','/student-finance-calculator')],
 faq=[('What Does This Planner Show?','Where Your UCAT Total Sits in the 2026 Test Cohort, & What to Check for Your Chosen School.'),
  ('Does a UCAT Percentile Show My Chance of an Offer?','No. Each School Uses the UCAT Differently, So It’s a Reference, Not a Prediction.'),
  ('What Was the Average UCAT Score in 2026?','The Mean Total Was 1918 & the Median 1920, From 42,359 Tests.'),
  ('Is This a Full List of UK Medical Schools?','Check the Medical Schools Council Course List for the Full, Current List.')],
 cta='Planning a Medicine Application?',
 meta=('Medicine Application Planner · UCAT 2026 Percentile Checker · Lurnable','See where your UCAT total sits in the official 2026 test cohort (median 1920, top 10% from 2250), your SJT band, and what to check for each UK medical school. Free, no sign-up.'))
