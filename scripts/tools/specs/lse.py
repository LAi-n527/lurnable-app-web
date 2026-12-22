from ukcalc import spec as uk
P=[('Economics',2885,217,'A*AA','Incl. A* Maths','TMUA'),('Law (LLB)',3102,193,'A*AA','A-Levels',''),('Accounting & Finance',2849,156,'A*AA','Incl. A Maths',''),
 ('Management',2407,163,'AAA','Incl. A Maths',''),('Philosophy, Politics & Economics',1183,49,'A*AA','Incl. A* Maths',''),('Politics & International Relations',1100,33,'AAA','A-Levels',''),
 ('Finance',1526,69,'A*AA','Incl. A* Maths',''),('Mathematics & Economics',896,60,'A*AA','Incl. A* Maths',''),('Politics & Economics',1221,71,'AAA','Incl. Maths',''),
 ('Psychological & Behavioural Science',1125,66,'A*AA','Incl. a Science, Maths or Psychology',''),('International Relations',830,60,'AAA','A-Levels',''),('History',522,46,'AAA','A-Levels',''),('Sociology',428,41,'AAB','A-Levels','')]
C=[dict(n=n,r=round(100*p/a),rs=f'{round(a/p)} to 1',rl='Applications per Place',rn=f'{a:,} Applications, {p} Places (2025)',o=o,on=on,t=t) for n,a,p,o,on,t in P]
spec=uk(comp='LseCalc', slug='lse-calculator', group='Universities & Admissions', crumb='LSE Calculator', courseLabel='Programme',
 h1=('LSE Calculator: ','What Are My Chances of Getting Into LSE?'), sub='LSE’s Published Competition for Your Programme, & How Your Profile Compares.',
 badges=['Official LSE Figures'], courses=C, default='Economics',
 next_steps=['Check Your Programme Page for Subject Requirements.','Apply by 13 January 2027 Through UCAS.','Show Real Interest in the Subject in Your Personal Statement.'],
 source='LSE Programme Pages: 2025 Applications & Intake, 2027 Standard Offers; LSE Entry Requirements (TMUA).',
 sourceShort='LSE’s Programme Pages (2025 Applications & Places, 2027 Standard Offers).',
 next=('Free · Next Tool','Imperial Calculator','Compare Imperial College London.','/imperial-calculator','Open the Calculator'),
 related=[('University ROI','Earnings by Subject','/university-roi'),('UCAS Points Calculator','Turn Grades Into Points','/ucas-points-calculator'),('Student Finance','What You Can Borrow','/student-finance-calculator')],
 faq=[('What Does Applications per Place Mean?','How Many People Applied for Each First-Year Place in 2025, From LSE’s Programme Pages.'),
  ('Does LSE Use an Admissions Test?','The TMUA Is Required for BSc Economics & BSc Econometrics & Mathematical Economics.'),
  ('Does Meeting the Offer Guarantee a Place?','No. LSE Says Many Well-Qualified Applicants Miss Out Each Year.'),
  ('Is My Band a Prediction?','No. It Shows How Your Profile Compares With the Standard Offer & the Competition.')],
 cta='Applying to LSE?',
 meta=('LSE Calculator · What Are My Chances of Getting Into LSE? (2027 Entry) · Lurnable','See LSE’s 2025 applications per place for your programme and the 2027 standard offer, then how your grades, GCSEs and TMUA compare. Free, no sign-up.'))
