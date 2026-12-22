spec=dict(comp='Freedom', slug='freedom-number', group='Money', crumb='Freedom Number',
 h1=('Freedom Number: ','How Much Would I Need to Be Free?'), sub='The Savings That Could Cover Your Lifestyle for Good, & When You Might Get There.',
 badges=['Assumptions Shown'], note='An Illustration, Not Financial Advice. Returns Aren’t Guaranteed.',
 step1='Your Numbers', step2='Your Freedom Number',
 fields=[dict(k='cur', type='chips', label='Currency', opts=[['GBP','£ Pounds'],['INR','₹ Rupees'],['USD','$ Dollars']]),
  dict(k='cost', type='number', label='Monthly Lifestyle Cost (Today’s Money)', ph='e.g. 2500'),
  dict(k='age', type='number', label='Your Age', ph='e.g. 17'),
  dict(k='saved', type='number', label='Savings So Far', ph='e.g. 0'),
  dict(k='monthly', type='number', label='Monthly Saving Once Working', ph='e.g. 600'),
  dict(k='ret', type='chips', label='Growth After Inflation', opts=[['3','Cautious 3%'],['5','Middle 5%'],['7','Bold 7%']]),
  dict(k='wr', type='chips', label='Yearly Spend From Savings', opts=[['3.5','3.5%'],['4','4%']])],
 init={'cur':'GBP','cost':2500,'age':17,'saved':0,'monthly':600,'ret':'5','wr':'4'},
 compute=r'''
const sym = { GBP: '£', INR: '₹', USD: '$' }[st.cur];
const loc = st.cur === 'INR' ? 'en-IN' : 'en-GB';
const m = (n) => sym + Math.round(n).toLocaleString(loc);
const num = (k, d) => (st[k] === '' || st[k] == null) ? d : Number(st[k]);
const cost = num('cost', 0), age = num('age', 17), s0 = num('saved', 0), p = num('monthly', 0);
const r = Number(st.ret) / 100, wr = Number(st.wr) / 100;
const target = cost * 12 / wr;
const rm = Math.pow(1 + r, 1 / 12) - 1;
let bal = s0, n = 0; while (bal < target && n < 960) { bal = bal * (1 + rm) + p; n++; }
const yrs = n / 12; const reached = bal >= target && cost > 0;
const rows = [ { a: 'Growth After Inflation', n: 'Average Yearly Return Above Inflation', b: st.ret + '%' }, { a: 'Yearly Spend From Savings', n: 'Share of Savings Used Each Year', b: st.wr + '%' }, { a: 'All Figures', n: 'In Today’s Money', b: st.cur } ];
return { title: cost > 0 ? m(target) : 'Enter Your Monthly Cost', lead: cost > 0 ? 'Savings That Could Pay ' + m(cost) + ' a Month, Rising With Inflation.' : '',
 stats: [ { value: cost > 0 ? m(target) : '—', label: 'Freedom Number', note: 'Yearly Cost ÷ ' + st.wr + '%' }, { value: reached ? yrs.toFixed(1) + ' Years' : (p > 0 ? '80+ Years' : 'Add a Monthly Saving'), label: 'Time to Get There', note: 'Saving ' + m(p) + ' a Month' }, { value: reached ? 'Age ' + Math.round(age + yrs) : '—', label: 'Your Freedom Age', note: 'If Nothing Changes' }, { value: m(cost * 12), label: 'Yearly Lifestyle Cost', note: 'Today’s Money' } ],
 rows, listTitle: 'Ways to Get There Sooner', list: [ 'Save a Little More Each Year as Your Pay Rises.', 'Keep Big Fixed Costs, Like Rent, in Check.', 'Start Early: Time Matters More Than Amount.' ] };
''',
 source='Lurnable Illustration Using Compound Growth & a Fixed Yearly Withdrawal Rate.',
 sourceShort='A Simple Compound-Growth Illustration Using the Assumptions You Choose. Not Financial Advice.',
 next=('Free · Next Tool','University ROI','Graduate Earnings by Subject.','/university-roi','Open the Tool'), nextTitle='Plan the Money Side',
 prog=('UCP','Choose a Path That Fits Your Goals.','UCP Helps You Weigh Careers, Earnings & What Matters to You.'),
 related=[('Student Finance','What You Can Borrow','/student-finance-calculator'),('Cost of Living','City by City','/cost-of-living'),('Gap Year Planner','Is a Year Out Right?','/gap-year-planner')],
 faq=[('What Is a Freedom Number?','The Savings That Could Pay for Your Lifestyle Each Year Without Running Out, Based on a Withdrawal Rate.'),
  ('Why 4%?','A Common Rule of Thumb: Spend About 4% of Savings a Year. Lower Is More Cautious.'),
  ('Are the Returns Guaranteed?','No. Investments Can Fall. We Show After-Inflation Growth So Figures Stay in Today’s Money.'),
  ('Is This Financial Advice?','No. It’s an Illustration to Help You Think About Goals.')],
 cta='Thinking About Your Future?',
 meta=('Freedom Number Calculator · How Much Do I Need to Be Financially Free? · Lurnable','Work out your freedom number from your monthly lifestyle cost, and how long it could take to reach with your savings, in £, ₹ or $. Assumptions shown. Free, not financial advice.'))
