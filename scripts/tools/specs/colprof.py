import json, sys
sys.path.insert(0,'/home/claude/build/tools')
from selector import build
def spec_for(uni):
    C=build(uni)[0]; Name=uni.title()
    L=[dict(id=c['id'],n=c['n'],loc=c['loc'],ug=c['ug'],best=c['best'] or c['why'],central='centre' in c['loc'].lower() or 'central' in c['loc'].lower()) for c in C]
    return dict(comp=Name+'Colleges', slug='colleges/'+uni, group='Oxford & Cambridge', crumb=Name+' College Profiles',
     h1=(Name+' College Profiles: ','What Is Each College Really Like?'), sub='Every Undergraduate College at a Glance: Setting, Size & Who It Suits.',
     badges=[str(len(L))+' Colleges'], note='Visit if You Can. Open Days Are the Best Way to Feel the Difference.',
     step1='Filter', step2='Colleges',
     fields=[dict(k='sz', type='chips', label='Size', opts=[['all','Any Size'],['small','Smaller'],['large','Larger']]),
             dict(k='q', type='text', label='Search', ph='e.g. Merton or riverside')],
     init={'sz':'all','q':''},
     compute='const L = '+json.dumps(L)+r''';
const q = (st.q || '').toLowerCase(); const med = L.map(c => Number(c.ug) || 0).sort((a, b) => a - b)[Math.floor(L.length / 2)];
const F = L.filter(c => (st.sz === 'all' || (st.sz === 'small' ? Number(c.ug) <= med : Number(c.ug) > med)) && (!q || (c.n + ' ' + c.loc + ' ' + c.best).toLowerCase().includes(q)));
return { title: F.length + ' Colleges', lead: 'Open a College to See Its Full Profile.', rows: F.map(c => ({ a: c.n, h: '/colleges/'''+uni+r'''/' + c.id, n: c.loc, b: c.ug + ' Undergraduates', bs: 'font-weight:700;color:#6b6690' })) };
''',
     source=Name+' College Profiles Compiled by Lurnable From Each College’s Own Information.',
     sourceShort='Compiled by Lurnable From Each College’s Own Website & Prospectus.',
     next=('Free · Next Tool',Name+' College Selector','Find Your Best-Fit College.','/'+uni+'-college-selector','Open the Selector'), nextTitle='Find Your Best Fit',
     prog=('UEP','Scores Get You Considered. Your Story Gets You Chosen.','UEP Builds a Signature Project & an Application That Sounds Like You.'),
     related=[('Oxbridge Observatory','Oxford vs Cambridge','/oxbridge-observatory'),('College Explorer','Offers by College','/oxbridge-college-explorer'+('' if uni=='oxford' else '/cambridge')),(Name+' Calculator','How Do I Compare?','/'+uni+'-calculator')],
     faq=[('How Many Undergraduate Colleges Are There?',str(len(L))+' Accept Undergraduates Through the Standard Route.'),
          ('Does My College Choice Matter?','Less Than You Think. Strong Applicants Are Often Placed Elsewhere, & Open Applications Are Welcome.'),
          ('Are All Colleges the Same for Teaching?','Your Department Teaches Your Course; Your College Adds Tutorials or Supervisions, Housing & Community.')],
     cta='Applying to '+Name+'?',
     meta=(Name+' College Profiles · What Is Each '+Name+' College Really Like? · Lurnable','Browse every '+Name+' undergraduate college: setting, size and who it suits, with a full profile for each. Free.'))
