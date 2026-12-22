import json; from tc import tc, split
d=json.load(open('/home/claude/build/tools/post-gcse.json'))
qs=[]; S={}
for qi,q in enumerate(d['Q']):
    opts=[]
    for o in q['options']:
        oid=f"{qi}{o['id']}"; a,b=split(o['text']); opts.append([oid,a,b]); S[oid]=o['scores']
    qs.append({'t':tc(q['stem'].replace('’',"'")).replace("'",'’'),'opts':opts})
O={'alevels':('A-Levels','The Academic Route: Two Years of Deep Study, Then University.',['Pick 3 Subjects That Fit the Degrees You Might Want.','Check What Your Target Universities Require.','Consider an Extended Project (EPQ).']),
 'tlevels':('T-Levels','The Technical Route: Classroom Learning Plus a 45-Day Industry Placement.',['Browse T-Level Routes Like Digital, Engineering or Health.','Find Which Local Colleges Offer Them.','Ask How Placements Are Arranged.']),
 'vocational':('BTEC or Vocational','The Skills-First Route: Coursework & Practical Assessment.',['Look at Level 3 BTECs in Your Area of Interest.','Check Specialist Colleges for Creative or Technical Courses.','Ask Where Past Students Went Next.']),
 'apprenticeship':('Apprenticeship','Earn While You Learn, With No Tuition Fees.',['Search the Government’s Apprenticeship Service.','Look at Large Employers’ School-Leaver Programmes.','Level 3 Apprenticeships Can Start Straight After GCSEs.']),
 'gapyear':('Take Time to Decide','A Pause Can Help, but in England You Must Stay in Some Education or Training Until 18.',['Combine Part-Time Study With Work or Volunteering.','Try Taster Days at Local Colleges.','Talk to a Careers Adviser at School.'])}
spec=dict(comp='PostGcse', slug='post-gcse', group='Careers & Subjects', crumb='Post-GCSE Pathways Quiz',
 h1=('Post-GCSE Pathways: ','What Comes After My GCSEs?'), sub='12 Quick Questions. A-Levels, T-Levels, BTEC, Apprenticeship or Time to Decide.',
 badges=['12 Questions','3 Minutes'], note='A Starting Point for a Conversation, Not a Decision Made for You.',
 step1='Answer the Questions', step2='Your Best-Fit Route',
 fields=[dict(k='a', type='quiz', label='', qs=qs)], init={'a':[]},
 compute='const S = '+json.dumps(S)+'; const O = '+json.dumps(O)+r''';
const A = st.a || [];
if (A.length < 12) return { title: 'Your Route Appears Here', lead: 'Answer All 12 Questions. It Takes About 3 Minutes.' };
const tot = {}; A.forEach(id => Object.entries(S[id] || {}).forEach(([k, v]) => tot[k] = (tot[k] || 0) + v));
const ord = Object.entries(tot).sort((x, y) => y[1] - x[1]); const max = ord[0][1] || 1;
const top = O[ord[0][0]];
return { title: top[0], lead: top[1], barsTitle: 'How Each Route Matched', bars: ord.map(([k, v]) => ({ label: O[k][0], value: Math.round(100 * v / max) + '%', bar: H.barStyle(v, max, k === ord[0][0] ? '#4f46e5' : '#c9c3ec') })), listTitle: 'Your Next Steps', list: top[2] };
''',
 source='Lurnable’s Pathways Model; GOV.UK (Education & Training Until 18).', sourceShort='Your Answers, Scored Against Five Routes After GCSEs.',
 next=('Free · Next Tool','Subject Builder','See Which Degrees Your Subjects Lead To.','/subject-builder','Open the Tool'), nextTitle='Choose With Confidence',
 prog=('UCP','Choose Subjects That Fit, With an Advisor.','UCP Helps You Choose Subjects & a Direction With Confidence.'),
 related=[('Career Draft','Which Career Type Am I?','/career-draft'),('Ambition Engine','How Do I Get There?','/ambition-engine'),('Gap Year Planner','Is a Year Out Right?','/gap-year-planner')],
 faq=[('What Are My Options After GCSEs?','A-Levels, T-Levels, BTECs & Other Vocational Courses, or an Apprenticeship.'),
  ('Do I Have to Stay in Education Until 18?','In England, Yes: Full-Time Study, an Apprenticeship, or Part-Time Study With Work or Volunteering.'),
  ('Can I Go to University After a T-Level or BTEC?','Yes. Many Universities Accept Them. Check Each Course.'),
  ('How Accurate Is the Quiz?','It’s a Starting Point. Talk Your Result Through With a Teacher or Careers Adviser.')],
 cta='Choosing What Comes After GCSEs?',
 meta=('Post-GCSE Options Quiz · A-Levels, T-Levels, BTEC or Apprenticeship? · Lurnable','Twelve quick questions match you to A-levels, T-levels, BTEC, an apprenticeship or taking time to decide, with next steps for each. Free, no sign-up.'))
