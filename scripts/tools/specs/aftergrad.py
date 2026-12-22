import json; from tc import tc, split
d=json.load(open('/home/claude/build/tools/after-graduation.json'))
qs=[]; S={}
for qi,q in enumerate(d['Q']):
    opts=[]
    for j,o in enumerate(q['options']):
        oid=f"{qi}{j}"; a,b=split(o['text']); opts.append([oid,a,b]); S[oid]=o['scores']
    qs.append({'t':tc(q['stem'].replace('’',"'")).replace("'",'’'),'opts':opts})
O={'employment':('Graduate Job','Build Skills & Progress Inside an Organisation You Respect.',['Apply Early: Many Graduate Schemes Open in Autumn.','Target Organisations You Respect, Not Just Big Recruiters.','Compare Earnings by Subject With University ROI.']),
 'entrepreneurship':('Start Something','Build Something of Your Own, Starting Small.',['Talk to 20 Potential Customers Before Building Anything.','Look at University & Regional Start-Up Programmes.','Consider a Year in the Sector First to Build Contacts.']),
 'gapyear':('Take a Year to Explore','Step Back, Work or Travel, Then Choose With Clarity.',['Make It Purposeful: Work, Volunteer or Build.','Use It to Try a Sector Through an Internship.','Set a Date to Decide Your Next Step.']),
 'furtherstudy':('Further Study','A Masters or Conversion Course to Specialise or Switch Field.',['Check Whether Employers in Your Field Value a Masters.','Compare One-Year UK Courses With Options Abroad.','Look for Scholarships & Funded Places Early.']),
 'research':('Research & PhD','Go Deep Into Questions You Care About.',['Find 3–5 Supervisors Whose Work Excites You.','Look for Funded PhD Studentships.','Consider a Research Masters First.'])}
spec=dict(comp='AfterGrad', slug='after-graduation', group='Careers & Subjects', crumb='After Graduation Quiz',
 h1=('After Graduation Quiz: ','What Should I Do After University?'), sub='14 Quick Questions. Job, Start-Up, Year Out, Masters or PhD.',
 badges=['14 Questions','4 Minutes'], note='A Starting Point for Your Thinking, Not a Decision Made for You.',
 step1='Answer the Questions', step2='Your Best-Fit Next Step',
 fields=[dict(k='a', type='quiz', label='', qs=qs)], init={'a':[]},
 compute='const S = '+json.dumps(S)+'; const O = '+json.dumps(O)+r''';
const A = st.a || [];
if (A.length < 14) return { title: 'Your Next Step Appears Here', lead: 'Answer All 14 Questions. It Takes About 4 Minutes.' };
const tot = {}; A.forEach(id => Object.entries(S[id] || {}).forEach(([k, v]) => tot[k] = (tot[k] || 0) + v));
const ord = Object.entries(tot).sort((x, y) => y[1] - x[1]); const max = ord[0][1] || 1;
const top = O[ord[0][0]];
return { title: top[0], lead: top[1], barsTitle: 'How Each Path Matched', bars: ord.map(([k, v]) => ({ label: O[k][0], value: Math.round(100 * v / max) + '%', bar: H.barStyle(v, max, k === ord[0][0] ? '#4f46e5' : '#c9c3ec') })), listTitle: 'Your Next Steps', list: top[2] };
''',
 source='Lurnable’s Graduate Pathways Model.', sourceShort='Your Answers, Scored Against Five Paths After University.',
 next=('Free · Next Tool','University ROI','Graduate Earnings by Subject.','/university-roi','Open the Tool'), nextTitle='Plan Your Next Move',
 prog=('Advisory','Plan Your Next Move, With an Advisor.','Our Advisors Help Graduates Compare Jobs, Further Study & Study Abroad.'),
 related=[('Gap Year Planner','Is a Year Out Right?','/gap-year-planner'),('Country Map','Study Abroad Options','/where-to-study'),('Freedom Number','Plan Your Money Goals','/freedom-number')],
 faq=[('What Are My Options After University?','A Graduate Job, Starting a Business, a Year Out, a Masters, or Research Through a PhD.'),
  ('Is a Masters Worth It?','It Depends on Your Field. Check Whether Employers You Want Ask for One.'),
  ('Is a Gap Year After University a Bad Idea?','Not if It’s Purposeful & You Can Explain What You Did.'),
  ('How Accurate Is the Quiz?','It’s a Starting Point. Talk It Through With a Careers Adviser.')],
 cta='Not Sure What Comes After University?',
 meta=('After Graduation Quiz · What Should I Do After University? · Lurnable','Fourteen quick questions match you to a graduate job, starting something, a year out, a Masters or a PhD, with next steps for each. Free, no sign-up.'))
