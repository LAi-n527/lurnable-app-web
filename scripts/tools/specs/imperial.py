from ukcalc import spec as uk
P=[('Medicine',2149,661,'A*AA','Incl. Biology & Chemistry, A* in One','UCAT'),('Computing',3206,476,'A*A*A','Incl. A* Maths','TMUA'),('Mathematics',3900,718,'A*A*A','Incl. A* Maths & Further Maths','TMUA'),
 ('Physics',1962,712,'A*A*A','Incl. A* Maths & Physics','ESAT'),('Mechanical Engineering',2650,406,'A*A*A','Incl. A* Maths, Plus Physics','ESAT'),('Aeronautical Engineering',1667,326,'A*A*A','Incl. A* Maths, Plus Physics','ESAT'),
 ('Electrical & Electronic Engineering',1698,424,'A*A*A','Incl. A* Maths, Plus Physics','ESAT'),('Chemistry',1910,581,'AAA','Incl. Chemistry & Maths',''),('Biochemistry',1833,394,'AAA','Incl. Chemistry','ESAT'),
 ('Economics, Finance & Data Science',2183,309,'A*AA','Incl. A* Maths','TMUA')]
C=[dict(n=n,r=round(100*o/a),rs=f'{round(100*o/a)}%',rl='Department Offer Rate',rn=f'{o:,} Offers, {a:,} Applications (2025)',o=g,on=on,t=t) for n,a,o,g,on,t in P]
spec=uk(comp='ImperialCalc', slug='imperial-calculator', group='Universities & Admissions', crumb='Imperial Calculator',
 h1=('Imperial Calculator: ','What Are My Chances of Getting Into Imperial?'), sub='Imperial’s 2025 Offer Rate for Your Department, & How Your Profile Compares.',
 badges=['Official Imperial Figures'], courses=C, default='Computing',
 next_steps=['Check Your Course Page: Many Offers Are Higher Than the Minimum.','Book Your ESAT or TMUA Early.','Show Real Interest in the Subject in Your Personal Statement.'],
 source='Imperial College London Undergraduate Admissions Statistics 2021–2025 (Department Level); Course Pages for 2027 Entry.',
 sourceShort='Imperial’s Admissions Statistics (2025, by Department) & Its 2027-Entry Course Pages.',
 next=('Free · Next Tool','LSE Calculator','Compare the London School of Economics.','/lse-calculator','Open the Calculator'),
 related=[('Oxford Calculator','Compare Oxford','/oxford-calculator'),('Cambridge Calculator','Compare Cambridge','/cambridge-calculator'),('Student Finance','What You Can Borrow','/student-finance-calculator')],
 faq=[('What Does the Offer Rate Mean?','Offers Divided by Applications for the Whole Department in 2025, From Imperial’s Own Statistics.'),
  ('What Is the Minimum Entry Standard?','Imperial’s Lowest Usual Offer. Many Applicants Get Higher Offers.'),
  ('Which Tests Does Imperial Use?','UCAT for Medicine, ESAT for Engineering & Sciences, & TMUA for Maths, Computing & Economics.'),
  ('Is My Band a Prediction?','No. It Shows How Your Profile Compares With the Entry Standard & the Competition.')],
 cta='Applying to Imperial?',
 meta=('Imperial Calculator · What Are My Chances of Getting Into Imperial? (2027 Entry) · Lurnable','See Imperial’s 2025 offer rate for your department, the 2027 minimum entry standard and admissions test, then how your profile compares. Free, no sign-up.'))
