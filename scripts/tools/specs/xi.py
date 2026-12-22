import json
from tc import tc
P=json.load(open('/home/claude/build/tools/xi.json'))
qs=[{'t':tc(p['label']).replace('Your ','Your ')+': '+tc(p['role'].title()),'opts':[[f"{i}|{u[0]}",u[0],u[1]] for u in p['u']]} for i,p in enumerate(P)]
spec=dict(comp='UniversityXi', slug='university-xi', group='Universities & Admissions', crumb='University XI',
 h1=('University XI: ','Pick Your Dream Team of Universities'), sub='Eleven Picks, One for Each Position. See the Squad That Says the Most About You.',
 badges=['11 Picks','3 Minutes'], note='Just for Fun. A Quick Way to See Where Your Ambitions Point.',
 step1='Pick Your Squad', step2='Your University XI',
 fields=[dict(k='a', type='quiz', label='', qs=qs)], init={'a':[]},
 compute='const N = '+str(len(P))+'; const POS = '+json.dumps([tc(p['role'].title()) for p in P])+'; const C = '+json.dumps({u[0]:u[1] for p in P for u in p['u']})+r''';
const A = st.a || [];
if (A.length < N) return { title: 'Your Squad Appears Here', lead: 'Make All ' + N + ' Picks to See Your Team.' };
const picks = A.map(x => x.split('|')[1]); const cc = {}; picks.forEach(p => { const c = (C[p] || 'Other').split(',')[0]; cc[c] = (cc[c] || 0) + 1; });
const top = Object.entries(cc).sort((a, b) => b[1] - a[1]);
return { title: 'Your University XI', lead: 'Your Squad Leans ' + top[0][0] + (top.length > 1 ? ', With ' + top.length + ' Countries in the Team.' : '.'),
 rows: picks.map((p, i) => ({ a: POS[i], b: p, bs: 'font-weight:800' })), listTitle: 'What Next', list: [ 'Look Up Entry Requirements for Your Top Three Picks.', 'Compare Two of Them Head to Head.', 'Check the Cost of Living in Each City.' ] };
''',
 source='University List Curated by Lurnable.', sourceShort='A Fun Game Using a List of Universities Curated by Lurnable.',
 next=('Free · Next Tool','Compare Universities','Which University Wins Head to Head?','/compare','Compare Now'), nextTitle='From Dream Team to Shortlist',
 prog=('UEP','Turn Your Dream List Into Applications.','UEP Helps You Build a Balanced Shortlist & Strong Applications.'),
 related=[('Country Map','Where Should I Study?','/where-to-study'),('Ivy League Calculator','How Do I Compare?','/ivy-calculator'),('Career Draft','Which Career Type Am I?','/career-draft')],
 faq=[('What Is University XI?','A Fun Game: Pick a University for Each of 11 Positions & See Your Dream Team.'),
  ('Is This a Ranking?','No. It’s About What You Value, Not Which University Is Best.'),
  ('What Should I Do Next?','Compare Your Top Picks & Check Their Entry Requirements.')],
 cta='Dreaming Big About University?',
 meta=('University XI · Pick Your Dream Team of Universities · Lurnable','A free university game: pick one university for each of 11 positions, from your dream university to the best in India, and see the squad that reflects your ambitions.'))
