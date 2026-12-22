import json
TR={'explore':('Explore & Travel','A Planned Trip Can Build Confidence & Independence.',['Months 1–3: Work & Save, & Plan Your Route.','Months 4–8: Travel With a Clear Purpose, Like Language or Volunteering.','Months 9–12: Reflect, Then Prepare for Your Next Step.']),
 'builder':('Build Something','A Project Lets You Test an Idea & Show What You Can Do.',['Months 1–3: Pick One Project & a Clear Goal.','Months 4–8: Build, Share & Get Feedback.','Months 9–12: Write Up What You Learned.']),
 'earn':('Work & Earn','Paid Work Builds Savings, Skills & References.',['Months 1–3: Find a Job Linked to What You Might Study.','Months 4–8: Take On More Responsibility.','Months 9–12: Save for Your Next Step.']),
 'volunteer':('Volunteer','Volunteering Can Be Purposeful if the Role Is Real & Well Run.',['Months 1–3: Compare Roles, Costs & Safeguarding.','Months 4–8: Volunteer, Ideally Close to Your Interests.','Months 9–12: Record the Impact You Made.']),
 'study':('Study & Upskill','A Focused Learning Year Can Fill a Gap or Prepare for a Test.',['Months 1–3: Set One Clear Learning Goal.','Months 4–8: Take a Course, Resit or Prepare for a Test.','Months 9–12: Apply With Your New Results.']),
 'nomad':('Remote Work & Travel','Possible for Some, but Check Visas & Tax First.',['Months 1–3: Build an Online Skill & First Clients.','Months 4–8: Travel Only Where Your Visa Allows Work.','Months 9–12: Review Your Earnings & Plans.']),
 'purpose':('Time to Reset','Time to Step Back Can Help You Choose Well.',['Months 1–3: Rest, Then Try Short Work or Volunteering.','Months 4–8: Talk to People in Jobs You’re Curious About.','Months 9–12: Choose Your Next Step.']),
 'creative':('Creative & Portfolio Year','A Portfolio Year Helps for Art, Design, Music & Film Courses.',['Months 1–3: Set a Portfolio Goal & Deadlines.','Months 4–8: Make Work & Get Feedback.','Months 9–12: Finish & Present Your Portfolio.'])}
ST={'gcse':'In England, You Must Stay in Education or Training Until 18. Part-Time Study With 20+ Hours of Work or Volunteering Counts.',
 'alevel':'Apply Through UCAS Before or During Your Gap Year. You Can Ask for Deferred Entry to Start a Year Later.',
 'uni':'Graduate Jobs & Courses Usually Welcome a Gap Year if You Can Explain What You Did.'}
CO={'momentum':'Keep One Learning Habit Going: a Course, Reading or Project.','money':'Mix Paid Work With Your Plans. Many Gap Years Pay for Themselves.','uni':'Universities Value a Gap Year You Can Explain Clearly.','family':'Share a Written Plan With Dates. It Answers Most Worries.','direction':'Start With Paid Work, Then Add One Thing You’re Curious About.'}
spec=dict(comp='Gap', slug='gap-year-planner', group='Money', crumb='Gap Year Planner',
 h1=('Gap Year Planner: ','Should I Take a Gap Year?'), sub='Pick Your Stage, Plan & Worry. Get a Suggested Year, Month by Month.',
 badges=['For 2027–28'], note='A Suggested Plan, Not Advice for Everyone. Talk It Through With Family or a Teacher.',
 step1='Your Situation', step2='Your Suggested Plan',
 fields=[dict(k='stage', type='chips', label='Where Are You?', opts=[['gcse','After GCSEs'],['alevel','After A-Levels or IB'],['uni','After University']]),
  dict(k='track', type='select', label='What Would You Do?', opts=[[k,v[0]] for k,v in TR.items()]),
  dict(k='worry', type='chips', label='Your Biggest Worry', opts=[['momentum','Falling Behind'],['money','Money'],['uni','What Universities Think'],['family','Family Pressure'],['direction','No Clear Plan']])],
 init={'stage':'alevel','track':'earn','worry':'money'},
 compute='const TR = '+json.dumps(TR)+'; const ST = '+json.dumps(ST)+'; const CO = '+json.dumps(CO)+r''';
const t = TR[st.track];
return { title: t[0], lead: t[1], rows: [ { a: 'Before You Start', b: ST[st.stage], bs: 'font-weight:600;flex:1 1 260px' }, { a: 'Your Worry', b: CO[st.worry], bs: 'font-weight:600;flex:1 1 260px' } ], listTitle: 'Your Year, Month by Month', list: t[2] };
''',
 source='Lurnable Advisors; GOV.UK (Staying in Education or Training Until 18); UCAS (Deferred Entry).',
 sourceShort='Lurnable’s Advisors, Plus GOV.UK & UCAS Rules on Staying in Education & Deferred Entry.',
 next=('Free · Next Tool','Freedom Number','Plan Your Money Goals.','/freedom-number','Open the Tool'), nextTitle='Make the Year Count',
 prog=('UCP','Use the Year Well, With an Advisor.','UCP Helps You Choose a Direction & Plan the Steps.'),
 related=[('Student Finance','What You Can Borrow','/student-finance-calculator'),('Cost of Living','City by City','/cost-of-living'),('After Graduation Quiz','What Comes Next?','/after-graduation')],
 faq=[('Can I Take a Gap Year After GCSEs?','In England You Must Stay in Education or Training Until 18, but Part-Time Study Alongside Work or Volunteering Counts.'),
  ('Should I Apply to University Before My Gap Year?','Often Yes. You Can Apply for Deferred Entry & Start a Year Later.'),
  ('Do Universities Mind Gap Years?','Generally No, if You Can Explain What You Did & Learned.'),
  ('Can a Gap Year Pay for Itself?','It Can, if You Mix Paid Work With Your Plans.')],
 cta='Thinking About a Year Out?',
 meta=('Gap Year Planner 2027–28 · Should I Take a Gap Year? · Lurnable','Pick your stage, what you would do and your biggest worry, and get a suggested gap-year plan for 2027–28, month by month, with UCAS deferred entry and staying-in-education rules. Free.'))
