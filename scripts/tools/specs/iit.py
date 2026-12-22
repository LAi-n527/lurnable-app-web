import json
R={}
for l in open('/home/claude/build/tools/josaa2026.txt'):
    b,i,o,c=l.strip().split('|'); R.setdefault(b,{})['IIT '+i if not i.startswith('(') else 'IIT '+i]=int(c)
spec=dict(comp='IitPredictor', slug='iit-predictor', group='India Entrance & Admissions', crumb='IIT Predictor',
 h1=('IIT Predictor: ','Which IIT Could I Get?'), sub='Your JEE Advanced Rank Against Official JoSAA 2026 Final-Round Closing Ranks.',
 badges=['Official JoSAA 2026 Data'], note='Closing Ranks Change Every Year. Use This to Plan Your Choices, Not as a Promise.',
 step1='Your Rank', step2='IITs Within Reach',
 fields=[dict(k='rank', type='number', label='JEE Advanced Rank (CRL)', ph='e.g. 2500', hint='Open Seats, Gender-Neutral. Category Seats Use Category Ranks.'),
  dict(k='br', type='chips', label='Branch', opts=[['CSE','Computer Science'],['EE','Electrical'],['ME','Mechanical'],['CE','Civil']])],
 init={'rank':2500,'br':'CSE'},
 compute='const R = '+json.dumps(R)+r''';
const r = st.rank === '' ? 0 : st.rank;
const L = Object.entries(R[st.br]).sort((a, b) => a[1] - b[1]);
const rows = L.filter(([n, c]) => r > 0 && r <= c * 1.25).map(([n, c]) => ({ a: n, n: 'Closed at Rank ' + c.toLocaleString('en-IN'), band: r <= c * 0.8 ? 'Strong' : r <= c ? 'Possible' : 'Reach' }));
const strong = rows.filter(x => x.band !== 'Reach').length;
return { title: r > 0 ? (strong + ' IITs Within Your Rank') : 'Enter Your Rank', lead: r > 0 ? (rows.length ? 'Strong: Well Inside Last Year’s Closing Rank. Possible: Just Inside. Reach: Up to 25% Beyond.' : 'No IIT Closed Near This Rank for This Branch in 2026. Try Another Branch, or NITs Through JoSAA.') : '',
 stats: [ { value: r > 0 ? r.toLocaleString('en-IN') : '—', label: 'Your Rank', note: 'Common Rank List' }, { value: L[0][1].toLocaleString('en-IN'), label: 'Toughest Closing Rank', note: L[0][0] } ], rows };
''',
 source='JoSAA 2026 Opening & Closing Ranks, Round 5, IITs, Open Seats, Gender-Neutral.',
 sourceShort='Official JoSAA 2026 Round 5 Closing Ranks for Open, Gender-Neutral Seats at the IITs.',
 next=('Free · Next Tool','IIT vs the World','How IITs Compare With Universities Abroad.','/iit-vs-world','Open the Tool'), nextTitle='Plan Your JoSAA Choices',
 prog=('UEP','Weigh IITs Against Options Abroad, With an Advisor.','UEP Helps You Compare Routes & Build Strong Applications.'),
 related=[('Entrance Exams Guide','Which Exams Matter?','/entrance-exams'),('CUET Hub','Courses Through CUET','/cuet'),('Country Map','Study Abroad Options','/where-to-study')],
 faq=[('Where Do the Closing Ranks Come From?','JoSAA’s Official 2026 Round 5 Opening & Closing Ranks for Open, Gender-Neutral Seats.'),
  ('What If I’m in a Reserved Category?','Category Seats Close at Category Ranks, Which JoSAA Publishes Separately. Check JoSAA for Your Category.'),
  ('Will Ranks Be the Same Next Year?','No. They Shift Each Year, So Add Safer Choices to Your List.'),
  ('Which Branches Are Covered?','Computer Science, Electrical, Mechanical & Civil Engineering (Four-Year B.Tech).')],
 cta='Planning Your JoSAA Choices?',
 meta=('IIT Predictor 2026 · Which IIT Can I Get With My JEE Advanced Rank? · Lurnable','Compare your JEE Advanced rank with official JoSAA 2026 final-round closing ranks for Computer Science, Electrical, Mechanical and Civil at every IIT. Free, no sign-up.'))
