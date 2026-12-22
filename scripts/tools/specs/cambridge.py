import json; from ukcalc import spec as uk
D=json.load(open('/home/claude/build/tools/oxcam.json'))
spec=uk(comp='CambridgeCalc', slug='cambridge-calculator', group='Oxford & Cambridge', crumb='Cambridge Calculator',
 h1=('Cambridge Calculator: ','What Are My Chances of Getting Into Cambridge?'), sub='Cambridge’s 2025 Offer Rate for Your Course, & How Your Profile Compares.',
 badges=['Official Cambridge Figures'], courses=D['cam'], default='Medicine',
 next_steps=['Check Your Course Page for Subject Requirements.','Register for Your Admissions Test, If Your Course Has One.','Compare Colleges With the College Explorer.'],
 source='University of Cambridge Undergraduate Admissions Statistics, 2025 Cycle; Admission Tests for 2027 Entry.',
 sourceShort='Cambridge’s Admissions Statistics (2025 Cycle) & Its 2027-Entry Admission Test List.',
 next=('Free · Next Tool','Cambridge College Explorer','Which Colleges Made the Most Offers in Your Subject.','/oxbridge-college-explorer/cambridge','Open the Explorer'),
 related=[('Cambridge College Selector','Find Your Best-Fit College','/cambridge-college-selector'),('Oxford Calculator','Compare Oxford','/oxford-calculator'),('UCAS Points Calculator','Turn Grades Into Points','/ucas-points-calculator')],
 faq=[('What Does the Offer Rate Mean?','Offers Divided by Applications for Your Course in the 2025 Cycle, From Cambridge’s Own Statistics.'),
  ('Is My Band a Prediction?','No. It Shows How Your Grades, GCSEs & Test Compare With Successful Applicants.'),
  ('Does Cambridge Still Use the BMAT?','No. Medicine Now Uses the UCAT. Sciences Use the ESAT, & Maths, Economics & Computer Science the TMUA.'),
  ('What Is the Typical Offer?','A*A*A for Sciences & A*AA for Arts & Social Sciences. Mathematics Also Asks for STEP.')],
 cta='Applying to Cambridge?',
 meta=('Cambridge Calculator · What Are My Chances of Getting Into Cambridge? (2027 Entry) · Lurnable','See Cambridge’s 2025 offer rate for your course, the typical offer and 2027-entry admission test, then how your grades, GCSEs and test compare. Free, no sign-up.'))
