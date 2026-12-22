spec = dict(
 comp='Finance', slug='student-finance-calculator', group='Money', crumb='Student Finance',
 h1=('Student Finance Calculator: ', 'What Can I Borrow in 2026–27?'),
 sub='Tuition Fee Loan & Maintenance Loan for Students From England.',
 badges=['Official GOV.UK Figures'],
 note='An Estimate From Published Rates. Student Finance England Confirms Your Amount.',
 step1='Your Situation', step2='Your Estimate',
 fields=[
  dict(k='where', type='chips', label='Where Will You Live?', opts=[['home','With Parents'],['away','Away, Outside London'],['london','Away, in London'],['abroad','Year Abroad']]),
  dict(k='income', type='number', label='Household Income (£ a Year)', ph='e.g. 40000', hint='Usually Your Parents’ Income Before Tax, 2024–25 Tax Year.'),
  dict(k='years', type='chips', label='Course Length', opts=[[3,'3 Years'],[4,'4 Years'],[5,'5 Years'],[6,'6 Years']]),
 ],
 init={'where':'away','income':40000,'years':3},
 compute=r'''
const MAX = { home: 9118, away: 10830, london: 14135, abroad: 12403 };
const MIN = { home: 4013, away: 5048, london: 7039, abroad: 5996 };
const TOP = { home: 58387, away: 62410, london: 70131, abroad: 66069 };
const FEE = 9790;
const w = st.where, inc = st.income === '' ? 0 : st.income;
const loan = inc <= 25000 ? MAX[w] : inc >= TOP[w] ? MIN[w] : Math.ceil(MAX[w] - (inc - 25000) * (MAX[w] - MIN[w]) / (TOP[w] - 25000));
const yr = loan + FEE;
const lead = inc <= 25000 ? 'You Would Get the Full Maintenance Loan.' : inc >= TOP[w] ? 'You Would Get the Minimum Maintenance Loan.' : 'Your Loan Falls as Household Income Rises Above £25,000.';
return { title: H.gbp(yr) + ' a Year', lead,
 stats: [
  { value: H.gbp(loan), label: 'Maintenance Loan', note: 'For Living Costs, per Year' },
  { value: H.gbp(FEE), label: 'Tuition Fee Loan', note: 'Paid to Your University' },
  { value: H.gbp(loan / 3), label: 'Paid Each Term', note: 'Into Your Bank, 3 Times a Year' },
  { value: H.gbp(yr * st.years), label: 'Total Borrowed', note: 'Over ' + st.years + ' Years, Before Interest' } ],
 barsTitle: 'Maintenance Loan Range for Your Situation',
 bars: [
  { label: 'Your Estimate', value: H.gbp(loan), bar: H.barStyle(loan, MAX[w], '#4f46e5') },
  { label: 'Maximum', value: H.gbp(MAX[w]), bar: H.barStyle(MAX[w], MAX[w], '#c9c3ec') },
  { label: 'Minimum', value: H.gbp(MIN[w]), bar: H.barStyle(MIN[w], MAX[w], '#c9c3ec') } ],
 listTitle: 'Good to Know',
 list: [ 'You Repay 9% of Income Over £25,000 a Year, From the April After You Leave.',
  'Anything Left Is Written Off After 40 Years.',
  'Ask Your University About Bursaries: They Don’t Have to Be Repaid.' ] };
''',
 source='GOV.UK Student Finance 2026 to 2027 (Maximum & Minimum Loans, Tuition Fee Loan); Student Loan Repayment (Plan 5).',
 sourceShort='GOV.UK, Student Finance England Rates for 2026 to 2027.',
 next=('Free · Next Tool','Cost of Living','What Living Costs in 26 Student Cities.','/cost-of-living','Open the Tool'),
 nextTitle='Plan the Money Side',
 prog=('UEP','Choose Where to Apply, With an Advisor.','UEP Helps You Shortlist Universities & Build a Strong Application.'),
 related=[('University ROI','Earnings by Subject','/university-roi'),('Freedom Number','Plan Your Money Goals','/freedom-number'),('Gap Year Planner','Is a Year Out Right?','/gap-year-planner')],
 faq=[
  ('How Much Maintenance Loan Can I Get in 2026–27?','Up to £9,118 Living With Parents, £10,830 Away Outside London & £14,135 in London. It Falls as Household Income Rises Above £25,000.'),
  ('What Is the Minimum Maintenance Loan?','£4,013 With Parents, £5,048 Away Outside London & £7,039 in London. Every Eligible Student Gets at Least This.'),
  ('How Much Is the Tuition Fee Loan?','Up to £9,790 a Year in 2026–27, Paid Straight to Your University. It Doesn’t Depend on Income.'),
  ('When Do I Start Repaying?','From the April After You Leave, at 9% of Income Over £25,000 a Year. Anything Left Is Written Off After 40 Years.'),
  ('What About 2027–28?','The Rates Aren’t Published Yet. We’ll Update This as Soon as They Are.'),
  ('I Live in Wales, Scotland or Northern Ireland.','Your Rules Differ. Check Student Finance Wales, SAAS or Student Finance NI.'),
 ],
 cta='Worried About Paying for University?',
 meta=('Student Finance Calculator 2026–27 · Maintenance Loan by Household Income · Lurnable',
  'Work out your 2026–27 Student Finance England Maintenance Loan and Tuition Fee Loan by household income and where you will live. Official GOV.UK rates. Free, no sign-up.'),
)
