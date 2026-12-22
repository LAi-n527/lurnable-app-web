Q=[('goal','Where Do You Want to Work?',[['in','In India',1],['open','Not Sure Yet',0],['abroad','Abroad Long Term',-2]]),
   ('cost','How Much Does Cost Matter?',[['high','A Lot',2],['mid','Somewhat',0],['low','Not Much, or Scholarships Cover It',-1]]),
   ('field','What Do You Want to Study?',[['eng','Engineering or Computing',1],['sci','Pure Science or Research',0],['broad','Economics, Arts or Something Broad',-2]]),
   ('rank','Your JEE Advanced Prospects',[['top','Likely a Top Rank',2],['mid','Likely a Mid Rank',0],['none','Not Taking JEE',-3]])]
import json
spec=dict(comp='IitWorld', slug='iit-vs-world', group='India Entrance & Admissions', crumb='IIT vs the World',
 h1=('IIT vs the World: ','Should I Choose an IIT or Study Abroad?'), sub='Four Questions. See Which Route Fits Your Goals, & Why.',
 badges=['4 Questions'], note='Both Routes Lead to Great Careers. This Helps You Weigh What Matters to You.',
 step1='Your Priorities', step2='Your Leaning',
 fields=[dict(k=k, type='chips', label=l, opts=[[a,b] for a,b,_ in o]) for k,l,o in Q],
 init={k:o[1][0] for k,_,o in Q},
 compute='const W = '+json.dumps({k:{a:v for a,_,v in o} for k,_,o in Q})+r''';
const sc = Object.keys(W).reduce((s, k) => s + (W[k][st[k]] || 0), 0);
const iit = ['A Top-Firm Career in India’s Tech, Consulting or Finance', 'Low Cost & Strong Value for Money', 'A Peer Network Built Into Indian Industry', 'India’s Start-Up Scene'];
const abroad = ['A Long-Term Career or Life Abroad', 'Subjects IITs Offer Less, Like Economics, Arts or Design', 'A Broad, Flexible Degree', 'Global Exposure From Day One'];
const title = sc >= 2 ? 'Leaning Towards an IIT' : sc <= -2 ? 'Leaning Towards Studying Abroad' : 'Both Are Worth Exploring';
return { title, band: sc >= 2 ? 'IIT' : sc <= -2 ? 'Abroad' : 'Either', lead: 'Based on Your Answers. Talk It Through Before Deciding.',
 rows: [ { a: 'An IIT Suits You Best for', b: iit.join(' · '), bs: 'font-weight:600;flex:1 1 300px' }, { a: 'Abroad Suits You Best for', b: abroad.join(' · '), bs: 'font-weight:600;flex:1 1 300px' } ],
 listTitle: 'Your Next Steps', list: [ 'Shortlist Two IIT Branches & Two Universities Abroad.', 'Compare Total Cost, Including Living Costs.', 'Check Scholarships Before Ruling Abroad Out.' ] };
''',
 source='Lurnable Advisors’ Guidance on IIT & International Routes.',
 sourceShort='Guidance From Lurnable’s Advisors. Check Each Institution for Current Fees & Requirements.',
 next=('Free · Next Tool','IIT Predictor','Which IIT Could I Get?','/iit-predictor','Open the Tool'), nextTitle='Compare Your Options',
 prog=('UEP','Weigh India & Abroad, With an Advisor.','UEP Helps You Compare Routes & Build Strong Applications.'),
 related=[('Country Map','Where Should I Study?','/where-to-study'),('Cost of Living','City by City','/cost-of-living'),('Entrance Exams Guide','Which Exams Matter?','/entrance-exams')],
 faq=[('Is an IIT Better Than Studying Abroad?','Neither Is Better for Everyone. It Depends on Where You Want to Work, Cost & Your Subject.'),
  ('Is Studying Abroad Much More Expensive?','Usually, Yes. Scholarships Can Narrow the Gap, So Check Them Early.'),
  ('Can I Apply to Both?','Yes. Many Students Prepare for JEE & Apply Abroad in the Same Year.'),
  ('Why No Rankings Here?','Rankings Change Every Year. We Focus on Fit, Then You Can Check the Latest Rankings.')],
 cta='Weighing IIT Against Abroad?',
 meta=('IIT vs Studying Abroad · Which Is Right for Me? · Lurnable','Answer four quick questions to see whether an IIT or a university abroad fits your goals, budget and subject better, and why. Free, no sign-up.'))
