import json
S=[('Harvard',None,'Class of 2030 Rate Not Yet Published',1),('Yale',4.2,'2,328 Admitted of 54,919',1),('Princeton',None,'Just Over 4% · 46,618 Applied',1),('Columbia',4.2,'2,581 Admitted of 61,031',1),
   ('Penn',5.8,'3,575 Admitted of 61,264',0),('Brown',5.4,'2,564 Admitted of 47,937',0),('Dartmouth',5.8,'1,687 Admitted of 28,863',0),('Cornell',None,'5,776 Admitted; Applications Not Yet Published',0)]
spec = dict(
 comp='IvyCalc', slug='ivy-calculator', group='Universities & Admissions', crumb='Ivy League Calculator',
 h1=('Ivy League Calculator: ','How Do I Compare?'),
 sub='Each Ivy’s Latest Admit Rate, & How Your Profile Compares With Admitted Students.',
 badges=['Class of 2030 Figures'],
 note='Every Ivy Is a Reach for Everyone: Fewer Than 1 in 10 Applicants Get In.',
 step1='Your Profile', step2='Where You Stand',
 fields=[
  dict(k='sat', type='select', label='SAT Score (or ACT Equivalent)', opts=[['2','1550–1600'],['1','1500–1540'],['0','1450–1490'],['-1','1400–1440'],['-2','Below 1400'],['-1x','Not Taking a Test']]),
  dict(k='gpa', type='chips', label='Unweighted GPA', opts=[['2','3.95 or Above'],['1','3.85–3.94'],['0','3.7–3.84'],['-1','Below 3.7']]),
  dict(k='rigour', type='chips', label='Course Choice', opts=[['1','Most Demanding Available'],['0','Some Advanced Courses'],['-1','Few Advanced Courses']]),
  dict(k='acts', type='chips', label='Best Activity or Achievement', opts=[['2','National or International'],['1','Regional or State'],['0','School Leadership'],['-1','Taking Part']]),
 ],
 init={'sat':'1','gpa':'2','rigour':'1','acts':'1'},
 compute='const S = '+json.dumps(S)+r''';
const n = (v) => Number(String(v).replace('x', ''));
const sc = n(st.sat) + n(st.gpa) + n(st.rigour) + n(st.acts);
const profile = sc >= 5 ? 'Possible' : 'Reach';
const R = S.map(([name, rate, note, top]) => ({ a: name, n: (rate ? rate.toFixed(1) + '% · ' : '') + note, band: top ? 'Reach' : profile }));
const reasons = [];
if (n(st.sat) >= 1) reasons.push('Your Test Score Is in the Range Most Admitted Students Have.'); else reasons.push('Most Ivies Now Require the SAT or ACT. A Higher Score Would Help.');
if (n(st.gpa) >= 1) reasons.push('Your GPA Matches Admitted Students.'); else reasons.push('Most Admitted Students Have Near-Perfect Grades.');
if (n(st.acts) >= 1) reasons.push('A Standout Achievement Beyond School Helps You Stand Out.'); else reasons.push('Build One Activity Into Something Recognised Beyond School.');
return { title: 'Your Ivy League Snapshot', band: profile, lead: profile === 'Possible' ? 'You Look Like Admitted Students. It Still Comes Down to Essays, Recommendations & Fit.' : 'Apply if You Love Them, but Build a Balanced List With Safer Choices Too.',
 rows: R, listTitle: 'What Stands Out', list: reasons };
''',
 source='Each University’s Class of 2030 Admissions Figures, as Published Through 2026.',
 sourceShort='Each University’s Published Class of 2030 Figures. Harvard & Cornell Hadn’t Published Full Figures When We Checked.',
 next=('Free · Next Tool','GPA Converter','See How Your Grades Translate.','/gpa-converter','Open the Converter'),
 nextTitle='Build a Balanced List',
 prog=('UEP','Scores Get You Considered. Your Story Gets You Chosen.','UEP Builds a Signature Project & Essays That Sound Like You.'),
 related=[('Compare Universities','Head to Head','/compare'),('Oxford Calculator','Compare Oxford','/oxford-calculator'),('Country Map','Where Should I Study?','/where-to-study')],
 faq=[('Why Is Every Ivy a Reach?','Each Admits Roughly 4 to 9 in 100 Applicants, So No Profile Is a Safe Bet.'),
  ('Why Are Some Rates Missing?','Harvard & Cornell Hadn’t Published Full Class of 2030 Figures When We Checked. We’ll Add Them When They Do.'),
  ('Do I Need the SAT?','Most Ivies Now Require the SAT or ACT. Check Each University’s Current Policy.'),
  ('Is This a Prediction?','No. It Compares Your Profile With Admitted Students & Shows Each Published Rate.')],
 cta='Thinking About the US?',
 meta=('Ivy League Calculator · Acceptance Rates for the Class of 2030 & How You Compare · Lurnable','See each Ivy League university’s latest published admit rate and how your SAT, GPA, courses and activities compare with admitted students. Free, no sign-up.'),
)
