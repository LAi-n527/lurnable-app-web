import json
C=json.load(open('/home/claude/build/tools/cities.json'))
for c in C: c.pop('tip',None)
spec=dict(comp='Living', slug='cost-of-living', group='Money', crumb='Cost of Living',
 h1=('Student Cost of Living: ','What Will I Spend Each Month?'), sub='Rent, Food, Transport & Bills in 28 Student Cities, Plus UK Visa Figures.',
 badges=['28 Cities'], note='Typical Ranges for a Student Budget. Your Spending Will Vary.',
 step1='Your City', step2='Your Monthly Budget',
 fields=[dict(k='region', type='chips', label='Region', opts=[['UK','UK'],['Europe','Europe'],['India','India'],['Asia-Pacific','Asia-Pacific'],['North America','North America']]),
  dict(k='city', type='select', label='City', filterBy='region', opts=[[c['n'],c['n'],c['r']] for c in C]),
  dict(k='style', type='chips', label='Budget Style', opts=[['low','Careful'],['mid','Typical'],['high','Comfortable']])],
 init={'region':'UK','city':'London','style':'mid'},
 compute='const C = '+json.dumps(C)+r''';
let c = C.find(x => x.n === st.city) || C[0];
if (c.r !== st.region) { const f = C.find(x => x.r === st.region); if (f) c = f; }
const pick = (r) => st.style === 'low' ? r[0] : st.style === 'high' ? r[1] : Math.round((r[0] + r[1]) / 2);
const cur = c.cur.length > 1 ? c.cur + ' ' : c.cur;
const m = (n) => cur + Math.round(n).toLocaleString('en-GB');
const L = [['Rent', c.rent], ['Food', c.food], ['Transport', c.tr], ['Bills', c.ut]].map(([l, r]) => [l, pick(r)]);
const tot = L.reduce((s, x) => s + x[1], 0); const mx = Math.max(...L.map(x => x[1]));
const rows = [];
if (c.co === 'UK') { const v = c.n === 'London' ? 1570 : 1203; rows.push({ a: 'UK Student Visa: Money to Show', n: 'Per Month, for Up to 9 Months', b: '£' + v.toLocaleString('en-GB') }); }
return { title: c.n + ': ' + m(tot) + ' a Month', lead: 'Rent, Food, Transport & Bills for One Student.',
 stats: [ { value: m(tot), label: 'Per Month', note: 'Before Course Costs' }, { value: m(tot * 9), label: 'Per Academic Year', note: '9 Months' }, { value: m(tot * 12), label: 'Per Full Year', note: '12 Months' }, { value: Math.round(100 * L[0][1] / tot) + '%', label: 'Goes on Rent', note: 'Your Biggest Cost' } ],
 barsTitle: 'Where the Money Goes', bars: L.map(([l, v]) => ({ label: l, value: m(v), bar: H.barStyle(v, mx, '#4f46e5') })), rows };
''',
 source='Lurnable Estimates of Typical Student Costs (Dec 2026); GOV.UK Student Visa Money Requirement.',
 sourceShort='Typical Monthly Ranges Estimated by Lurnable (Checked Dec 2026). UK Visa Figures From GOV.UK.',
 next=('Free · Next Tool','Student Finance','What You Can Borrow for Fees & Living.','/student-finance-calculator','Open the Calculator'), nextTitle='Plan the Money Side',
 prog=('UEP','Choose Where to Apply, With an Advisor.','UEP Helps You Weigh Cost, Course & Country Together.'),
 related=[('Country Map','Where Should I Study?','/where-to-study'),('University ROI','Earnings by Subject','/university-roi'),('Freedom Number','Plan Your Money Goals','/freedom-number')],
 faq=[('How Much Money Do I Need for a UK Student Visa?','£1,570 a Month in London or £1,203 Elsewhere, for Up to 9 Months, Held for 28 Days in a Row.'),
  ('Where Do the City Costs Come From?','They’re Typical Ranges for a Student Budget, Estimated by Lurnable & Checked in December 2026.'),
  ('Does This Include Tuition?','No. It Covers Living Costs Only: Rent, Food, Transport & Bills.'),
  ('Which UK City Is Cheapest?','Of Our UK Cities, Glasgow, Sheffield & Newcastle Tend to Cost Least.')],
 cta='Planning Where to Study?',
 meta=('Student Cost of Living Calculator · 28 Cities, UK Visa Figures 2026 · Lurnable','Monthly student living costs in 28 cities across the UK, Europe, India, Asia-Pacific and North America, with the current UK Student visa money requirement (£1,570 London, £1,203 elsewhere). Free.'))
