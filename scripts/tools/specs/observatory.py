import json
D=json.load(open('/home/claude/build/tools/oxcam.json'))
ox={c['n']:c for c in D['ox']}; cam={c['n']:c for c in D['cam']}
PAIRS=[('Medicine','Medicine','Medicine'),('Law','Law','Law'),('Mathematics','Mathematics','Mathematics'),('Computer Science','Computer Science','Computer Science'),('Economics','Economics & Management','Economics'),('Engineering','Engineering Science','Engineering'),('History','History','History'),('Geography','Geography','Geography'),('Physics','Physics','Natural Sciences'),('Chemistry','Chemistry','Natural Sciences'),('Biology','Biology','Natural Sciences')]
R=[dict(s=s,o=ox[a]['r'],on=a,c=cam[b]['r'],cn=b) for s,a,b in PAIRS]
spec=dict(comp='Observatory', slug='oxbridge-observatory', group='Oxford & Cambridge', crumb='Oxbridge Observatory',
 h1=('Oxbridge Observatory: ','How Competitive Is Each Subject?'), sub='Oxford & Cambridge Side by Side, From Their Own Published Figures.',
 badges=['Official Figures'], note='Oxford Shows a 3-Year Average Success Rate; Cambridge Shows Its 2025 Offer Rate.',
 step1='Choose a Subject', step2='Oxford vs Cambridge',
 fields=[dict(k='s', type='select', label='Subject', opts=[[r['s'],r['s']] for r in R])],
 init={'s':'Medicine'},
 compute='const R = '+json.dumps(R)+r''';
const r = R.find(x => x.s === st.s) || R[0]; const mx = Math.max(...R.map(x => Math.max(x.o, x.c)));
return { title: r.s, lead: r.cn === 'Natural Sciences' && r.s !== 'Natural Sciences' ? 'At Cambridge, ' + r.s + ' Is Studied Within Natural Sciences.' : 'Higher Means More Applicants Get an Offer.',
 barsTitle: 'Share of Applicants Getting an Offer', bars: [ { label: 'Oxford · ' + r.on, value: r.o + '%', bar: H.barStyle(r.o, mx, '#4f46e5') }, { label: 'Cambridge · ' + r.cn, value: r.c + '%', bar: H.barStyle(r.c, mx, '#0f766e') } ],
 rows: R.map(x => ({ a: x.s, n: 'Oxford ' + x.o + '% · Cambridge ' + x.c + '%', b: x.o < x.c ? 'Oxford Tighter' : x.o > x.c ? 'Cambridge Tighter' : 'Similar', bs: 'font-weight:700' })),
 listTitle: 'Worth Knowing', list: [ 'About 3 in 10 Successful Oxford Applicants Get Their Offer From a Different College.', 'You Can Apply to Oxford or Cambridge in the Same Year, Not Both.', 'Cambridge Teaches Biology, Chemistry & Physics Within Natural Sciences.' ] };
''',
 source='University of Oxford Course Pages (3-Year Averages); University of Cambridge Admissions Statistics (2025 Cycle); Oxford Admissions Report (College Reallocation).',
 sourceShort='Oxford’s Course Pages, Cambridge’s 2025 Admissions Statistics & Oxford’s Admissions Report.',
 next=('Free · Next Tool','Oxford Calculator','How Do I Compare for Oxford?','/oxford-calculator','Open the Calculator'), nextTitle='Find Your Best Fit',
 prog=('UEP','Scores Get You Considered. Your Story Gets You Chosen.','UEP Builds a Signature Project & an Application That Sounds Like You.'),
 related=[('Cambridge Calculator','How Do I Compare?','/cambridge-calculator'),('College Explorer','Offers by College','/oxbridge-college-explorer'),('Oxford College Selector','Find Your Best-Fit College','/oxford-college-selector')],
 faq=[('Is Oxford or Cambridge Harder to Get Into?','It Depends on the Subject. Compare Your Subject Here.'),
  ('Why Do the Figures Differ in Type?','Oxford Publishes 3-Year Average Success Rates; Cambridge Publishes Yearly Offers & Applications.'),
  ('Can I Apply to Both?','No. You Can Apply to Only One of Them in the Same Year, Apart From Rare Exceptions.'),
  ('Does College Choice Matter?','Not Much: About 3 in 10 Successful Oxford Applicants Are Offered a Place at a Different College.')],
 cta='Choosing Between Oxford & Cambridge?',
 meta=('Oxbridge Observatory · Oxford vs Cambridge Acceptance Rates by Subject · Lurnable','Compare Oxford and Cambridge acceptance rates subject by subject from their own published figures, from Medicine and Law to Natural Sciences. Free.'))
