import json, re
D=json.load(open('/home/claude/build/tools/colleges.json')); P,S,O=D['P'],D['S'],D['O']
BAD=re.compile(r"Prime Minister|\bPMs?\b|alum|President|Nobel|Tolkien|Lewis|Wilde|Thatcher|Hawking|Newton|Darwin|Byron|Milton|Wordsworth|Turing|famous|notable|Queen|King [A-Z]|Prince|Princess|Duke|Lord |Harry|Norrington|Hugh Grant|Bhutto|Wren|Rosamund|Murdoch|Samuel Johnson|Wesley|Cameron|Golding|Firth|Berners|Halley|Shelley|Loach|Edith Hall|Tony Hill|Booker|Aung San|Suu Kyi|Jacobsen|Rhodes|Ted Hughes|Bryson|Cleese|Marlowe|Nick Drake|Clegg|Darling|Plath|Emma Thompson|Greer|Spacey|Cromwell|World Wide|Pepys|\b[A-Z]\.[A-Z]\.|Eliot|Tolkien", re.I)
def scrub(t):
    if not t: return ''
    out=[x for x in re.split(r'(?<=[.!?])\s+', t) if not BAD.search(x)]
    return ' '.join(out)
GRAD={"wolfson_ox","reuben","all_souls","st_antonys","linacre","green_templeton","nuffield","kellogg","st_cross","blackfriars","campion_hall","st_benets","wycliffe_hall"}
def build(uni):
    U='OXFORD' if uni=='oxford' else 'CAMBRIDGE'
    cols=[c for c in P[U+'_COLLEGE_PROFILES'] if c['approxUndergrads']>0 and not c.get('matureOnly') and c['id'] not in GRAD and (uni!='oxford' or c['university']=='oxford')]
    N=S[U+'_COLLEGE_NARRATIVES']; DIM=S[U+'_COLLEGE_DIMENSIONS']; SUB=S[U+'_SUBJECT_COLLEGE_DATA']
    C=[]
    for c in cols:
        n=N.get(c['id'],{})
        d=DIM.get(c['id']) or {'academicIntensity':c['scores']['intensity'],'socialDiversity':3,'cityLocation':5 if c['location']=='central' else 3 if c['location']=='north_oxford' else 2,'pressureStyle':c['scores']['intensity']}
        st=(O['OXFORD_COLLEGE_OFFICIAL_STATS'].get(c['id']) if uni=='oxford' else None) or {}
        C.append(dict(id=c['id'],n=c['name'],loc=c['locationDesc'],ug=st.get('totalUndergrads') or c['approxUndergrads'],acc=c['accommodationGuaranteed'] if not st else ('Accommodation: '+st['accommodationAvailability'].title()),
          why=scrub(n.get('whyThisCollege','')) or scrub(c.get('bestFor','')) or scrub(c.get('locationDesc','')),watch=scrub(n.get('watchOutFor','')),best=scrub(c.get('bestFor','')),d=d))
    subs=[x for x in S[U+'_SUBJECTS']]
    strength={s:{cid:v.get('strengthRating') for cid,v in m.items() if v.get('strengthRating')} for s,m in SUB.items()}
    base=[{'t':'How Intense Do You Want Your Studies?','opts':[['intensity:5','As Driven as Possible','Among the Most Academically Driven'],['intensity:3','Challenging, With Room to Breathe',''],['intensity:1','Excellent, but With a Full Life Outside','']]},
          {'t':'What Kind of Community Suits You?','opts':[['social:5','Diverse & Progressive','A Mixed, Inclusive Community'],['social:3','Balanced','A Good Mix of Backgrounds'],['social:1','Traditional','Heritage & Established Culture']]},
          {'t':'Where Would You Like to Live?','opts':[['location:5','Right in the Centre','Everything on Your Doorstep'],['location:3','Near the Centre, a Little Quieter','A Short Walk or Cycle'],['location:1','Further Out, More Space','A Different Atmosphere']]},
          {'t':'How Do You Handle Pressure?','opts':[['pressure:5','I Thrive on It',''],['pressure:3','Fine With Some Support',''],['pressure:1','I Value Strong Pastoral Care','']]}]
    from tc import split, tc
    extra={}
    for cl,qs in S['CLUSTER_QUESTIONS'].items():
        extra[cl]=[{'t':tc(q['question']),'opts':[[f"cl_{q['id']}:{o['value']}",*split(o['label'])] for o in q['options']]} for q in qs]
    clusterOf={x['slug']:x['cluster'] for x in subs}
    return C,subs,base,extra,clusterOf,strength
def spec(uni):
    C,subs,base,extra,clusterOf,strength=build(uni)
    Name='Oxford' if uni=='oxford' else 'Cambridge'
    return dict(comp=Name+'Selector', slug=uni+'-college-selector', group='Oxford & Cambridge', crumb=Name+' College Selector',
     h1=('Which '+Name+' College ','Is Right for You?'), sub='Choose Your Subject, Answer a Few Questions & See Your Best-Fit Colleges.',
     badges=[str(len(C))+' Colleges'], note='College Choice Rarely Changes Your Chances Much. Pick Where You’d Be Happiest.',
     step1='Your Answers', step2='Your Best-Fit Colleges',
     fields=[dict(k='subj', type='select', label='Your Subject', opts=[[x['slug'],x['label']] for x in subs]),
             dict(k='a', type='quiz', label='', qs=base, extra=extra, clusterOf=clusterOf, subjKey='subj')],
     init={'subj':subs[0]['slug'],'a':[]},
     compute='const C = '+json.dumps(C)+'; const ST = '+json.dumps(strength)+'; const CO = '+json.dumps(clusterOf)+'; const NX = '+json.dumps({k:len(v) for k,v in extra.items()})+r''';
const A = st.a || []; const need = 4 + (NX[CO[st.subj]] || 0);
if (A.length < need) return { title: 'Your Colleges Appear Here', lead: 'Pick Your Subject, Then Answer ' + need + ' Quick Questions.' };
const v = {}; const cl = []; A.forEach(x => { const [k, n] = x.split(':'); if (k.startsWith('cl_')) cl.push(Number(n)); else v[k] = Number(n); });
const sub = ST[st.subj] || {};
const R = C.map(c => { const d = c.d;
  const acad = Math.max(0, 100 - (Math.abs(d.academicIntensity - v.intensity) + Math.abs(d.pressureStyle - v.pressure)) * 12);
  const soc = Math.max(0, 100 - (Math.abs(d.socialDiversity - v.social) + Math.abs(d.cityLocation - v.location)) * 12);
  let sf = sub[c.id] ? sub[c.id] * 18 : 60; if (cl.length) { const avg = cl.reduce((a, b) => a + b, 0) / cl.length; sf = Math.round((sf + 100 - Math.abs(d.academicIntensity - avg) * 12) / 2); }
  sf = Math.max(0, Math.min(100, sf));
  return { c, score: Math.round(acad * 0.35 + soc * 0.35 + sf * 0.30) }; }).sort((a, b) => b.score - a.score);
const top = R[0].c;
return { title: top.n, lead: top.why, stats: [ { value: R[0].score + '%', label: 'Match', note: 'With Your Answers' }, { value: String(top.ug), label: 'Undergraduates', note: 'Approximately' } ],
 rows: R.slice(0, 5).map((x, i) => ({ a: (i + 1) + '. ' + x.c.n, n: x.c.loc, b: x.score + '% Match' })),
 listTitle: 'Good to Know About ' + top.n, list: [top.watch, top.acc, top.best].filter(Boolean) };
''',
     source=Name+' College Profiles Compiled by Lurnable'+(', With Oxford’s Published College Statistics (2025).' if uni=='oxford' else '.'),
     sourceShort='College Profiles Compiled by Lurnable From Each College’s Own Information'+(' & Oxford’s 2025 College Statistics.' if uni=='oxford' else '.'),
     next=('Free · Next Tool',Name+' College Explorer','Which Colleges Made the Most Offers in Your Subject.','/oxbridge-college-explorer'+('' if uni=='oxford' else '/cambridge'),'Open the Explorer'), nextTitle='Strengthen Your Application',
     prog=('UEP','Scores Get You Considered. Your Story Gets You Chosen.','UEP Builds a Signature Project & an Application That Sounds Like You.'),
     related=[(Name+' Calculator','How Do I Compare?','/'+uni+'-calculator'),(('Cambridge' if uni=='oxford' else 'Oxford')+' College Selector','Compare the Other University','/'+('cambridge' if uni=='oxford' else 'oxford')+'-college-selector'),('UCAS Points Calculator','Turn Grades Into Points','/ucas-points-calculator')],
     faq=[('Does My College Choice Affect My Chances?','Only a Little. Strong Applicants Are Often Moved to Other Colleges, & Open Applications Are Welcome.'),
          ('How Does the Match Work?','Your Answers Are Compared With Each College’s Size, Setting, Academic Style & Strength in Your Subject.'),
          ('Can I Apply to More Than One College?','No. You Pick One College or Make an Open Application.'),
          ('Should I Visit?','Yes, if You Can. Open Days Are the Best Way to Feel the Difference.')],
     cta='Applying to '+Name+'?',
     meta=(Name+' College Selector · Which '+Name+' College Should You Apply To? · Lurnable','Find your best-fit '+Name+' college. Choose your subject, answer a few quick questions and see your top matches across '+str(len(C))+' colleges. Free, no sign-up.'))
