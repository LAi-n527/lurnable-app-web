import json; from ukcalc import spec as uk
D=json.load(open('/home/claude/build/tools/oxcam.json'))
spec=uk(comp='OxfordCalc', slug='oxford-calculator', group='Oxford & Cambridge', crumb='Oxford Calculator',
 h1=('Oxford Calculator: ','What Are My Chances of Getting Into Oxford?'), sub='Oxford’s Published Success Rate for Your Course, & How Your Profile Compares.',
 badges=['Official Oxford Figures'], courses=D['ox'], default='Medicine',
 next_steps=['Check Your Course Page for the Latest Requirements.','Book Your Admissions Test Early, If Your Course Has One.','Compare Colleges With the College Explorer.'],
 source='University of Oxford Course Pages (3-Year Averages) & Admissions Tests for 2027 Entry.',
 sourceShort='Oxford’s Course Pages (3-Year Average Success Rates) & Its 2027-Entry Admissions Test List.',
 next=('Free · Next Tool','Oxford College Explorer','Which Colleges Made the Most Offers in Your Subject.','/oxbridge-college-explorer','Open the Explorer'),
 related=[('Oxford College Selector','Find Your Best-Fit College','/oxford-college-selector'),('Cambridge Calculator','Compare Cambridge','/cambridge-calculator'),('UCAS Points Calculator','Turn Grades Into Points','/ucas-points-calculator')],
 faq=[('What Does the Success Rate Mean?','The Share of Applicants Who Got an Offer, Averaged Over Three Years, From Oxford’s Course Pages.'),
  ('Is My Band a Prediction?','No. It Shows How Your Grades, GCSEs & Test Compare With Successful Applicants.'),
  ('Which Tests Does Oxford Use for 2027 Entry?','ESAT, TMUA or TARA for Some Courses, UCAT for Medicine & LNAT for Law. Many Courses Have No Test.'),
  ('Does My College Choice Change My Chances?','Not Much. Oxford Moves Strong Applicants Between Colleges, & Open Applications Are Welcome.')],
 cta='Applying to Oxford?',
 meta=('Oxford Calculator · What Are My Chances of Getting Into Oxford? (2027 Entry) · Lurnable','See Oxford’s published success rate for your course, the typical offer and 2027-entry admissions test, then how your grades, GCSEs and test compare. Free, no sign-up.'))
