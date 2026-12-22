import json, re
G=json.load(open('/home/claude/build/tools/compare.json'))
slug=lambda n: re.sub(r'^-|-$','',re.sub(r'[^a-z0-9]+','-',n.lower()))
GROUPS=[('RUSSELL_GROUP','Russell Group'),('LONDON_PAIRS','London'),('TOP_UK','Top UK'),('SUBJECT_PAIRS','By Subject'),('US_PAIRS','United States'),('AU_PAIRS','Australia')]
P=[]
for k,l in GROUPS:
    for p in G[k]:
        tag=(p.get('tag') or '').title().replace(' And ',' & ')
        P.append(dict(g=k,a=p['a'],b=p['b'],t=tag,h='/compare/'+slug(p['a'])+'-vs-'+slug(p['b'])))
spec=dict(comp='CompareHub', slug='compare', group='Universities & Admissions', crumb='Compare Universities',
 h1=('Compare Universities: ','Which University Wins Head to Head?'), sub='Popular Match-Ups Side by Side: Rankings, Entry, Cost & Student Life.',
 badges=[str(len(P))+' Match-Ups'], note='Rankings & Fees Change Each Year. Each Comparison Shows Its Data Date.',
 step1='Choose a Group', step2='Match-Ups',
 fields=[dict(k='g', type='chips', label='Group', opts=[[k,l] for k,l in GROUPS])],
 init={'g':'RUSSELL_GROUP'},
 compute='const P = '+json.dumps(P)+r''';
const L = P.filter(p => p.g === st.g);
return { title: L.length + ' Match-Ups', lead: 'Open a Match-Up for the Full Side-by-Side Comparison.', rows: L.map(p => ({ a: p.a + ' vs ' + p.b, h: p.h, n: p.t, b: 'Compare →', bs: 'font-weight:800;color:#4f46e5' })) };
''',
 source='Lurnable’s University Comparisons, Built From Published Rankings, Fees & Admissions Data.',
 sourceShort='Each Comparison Lists Its Own Sources & Data Date.',
 next=('Free · Next Tool','Oxford Calculator','How Do I Compare for Oxford?','/oxford-calculator','Open the Calculator'), nextTitle='Build Your Shortlist',
 prog=('UEP','Build a Balanced Shortlist, With an Advisor.','UEP Helps You Choose Universities Where You’ll Thrive.'),
 related=[('Country Map','Where Should I Study?','/where-to-study'),('University ROI','Earnings by Subject','/university-roi'),('Cost of Living','City by City','/cost-of-living')],
 faq=[('How Should I Compare Two Universities?','Look at Your Course, Not Just the University: Teaching, Entry Grades, Cost & Where Graduates Go.'),
  ('Are Rankings Reliable?','They’re One Signal. Course Fit & Student Life Matter as Much.'),
  ('Can I Compare Any Two Universities?','Start With These Popular Match-Ups; More Are Added Regularly.')],
 cta='Choosing Between Universities?',
 meta=('Compare Universities Head to Head · UCL vs King’s, Imperial vs UCL & More · Lurnable','Compare popular university match-ups side by side, from Russell Group and London rivals to US and Australian universities. Rankings, entry, cost and student life. Free.'))
