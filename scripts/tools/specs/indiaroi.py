spec=dict(comp='IndiaRoi', slug='india-roi', group='India Entrance & Admissions', crumb='India Career ROI',
 h1=('India Career ROI: ','Is My Degree Worth the Cost?'), sub='Enter the Fees & a Realistic Starting Salary. See Your Total Cost & When It Pays Back.',
 badges=['₹ Lakh'], note='Your Own Figures Drive This. Ask the College for Fees & Recent Placement Reports.',
 step1='Your Numbers', step2='Your Return',
 fields=[dict(k='fee', type='number', label='Fees per Year (₹ Lakh)', ph='e.g. 2.5'),
  dict(k='live', type='number', label='Living Costs per Year (₹ Lakh)', ph='e.g. 1.5'),
  dict(k='yrs', type='chips', label='Course Length', opts=[[3,'3 Years'],[4,'4 Years'],[5,'5 Years'],[6,'6 Years']]),
  dict(k='sal', type='number', label='Expected Starting Salary (₹ Lakh a Year)', ph='e.g. 8', hint='Use the Median From the College’s Placement Report, Not the Highest.'),
  dict(k='g', type='chips', label='Yearly Salary Growth', opts=[['5','Steady 5%'],['8','Good 8%'],['12','Fast 12%']])],
 init={'fee':2.5,'live':1.5,'yrs':4,'sal':8,'g':'8'},
 compute=r'''
const n = (k) => (st[k] === '' || st[k] == null) ? 0 : Number(st[k]);
const cost = (n('fee') + n('live')) * st.yrs; const g = Number(st.g) / 100; const sal = n('sal');
let earned = 0, be = 0; const bars = [];
for (let y = 1; y <= 10; y++) { const s = sal * Math.pow(1 + g, y - 1); earned += s * 0.3; if (!be && earned >= cost) be = y; if (y === 1 || y === 5 || y === 10) bars.push([y, s]); }
const L = (v) => '₹' + v.toFixed(1) + 'L';
const mx = Math.max(...bars.map(b => b[1]), 1);
return { title: cost > 0 ? 'Total Cost ' + L(cost) : 'Enter Your Figures', lead: sal > 0 ? (be ? 'Paid Back in About ' + be + ' Year' + (be > 1 ? 's' : '') + ' if You Save 30% of Your Salary.' : 'Takes Over 10 Years to Pay Back at 30% Savings.') : '',
 stats: [ { value: L(cost), label: 'Total Cost', note: 'Fees & Living, ' + st.yrs + ' Years' }, { value: be ? be + ' Years' : '10+ Years', label: 'Pay-Back Time', note: 'Saving 30% of Salary' }, { value: L(sal * Math.pow(1 + g, 9)), label: 'Salary in Year 10', note: 'At ' + st.g + '% Growth' }, { value: sal > 0 ? (cost / sal).toFixed(1) + '×' : '—', label: 'Cost vs Starting Salary', note: 'Lower Is Better' } ],
 barsTitle: 'Your Salary Over Time', bars: bars.map(([y, s]) => ({ label: 'Year ' + y, value: L(s), bar: H.barStyle(s, mx, '#4f46e5') })) };
''',
 source='Your Own Figures; Pay-Back Assumes You Save 30% of Your Salary.',
 sourceShort='A Simple Illustration Using the Figures You Enter. Not Financial Advice.',
 next=('Free · Next Tool','University ROI','Official UK Graduate Earnings by Subject.','/university-roi','Open the Tool'), nextTitle='Compare Your Options',
 prog=('UEP','Compare Costs & Outcomes, With an Advisor.','UEP Helps You Weigh Courses, Colleges & Countries.'),
 related=[('IIT Predictor','Which IIT Could I Get?','/iit-predictor'),('CUET Hub','Courses Through CUET','/cuet'),('Freedom Number','Plan Your Money Goals','/freedom-number')],
 faq=[('Where Should I Get the Salary Figure?','From the College’s Official Placement Report: Use the Median, Not the Highest Package.'),
  ('Why Save 30%?','It’s a Simple, Cautious Assumption. Change It in Your Head if You’ll Save More or Less.'),
  ('Does This Include Loans or Interest?','No. Add Interest to Your Fees if You’re Borrowing.'),
  ('Is This Financial Advice?','No. It’s an Illustration to Help You Compare Options.')],
 cta='Weighing Up a Course in India?',
 meta=('India Career ROI Calculator · Is My Degree Worth the Cost? · Lurnable','Enter course fees, living costs and a realistic starting salary to see the total cost of an Indian degree, your pay-back time and salary growth over 10 years, in ₹ lakh. Free.'))
