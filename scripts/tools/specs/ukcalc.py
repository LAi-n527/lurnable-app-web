"""Shared spec for UK selective-university calculators (Oxford, Cambridge, LSE, Imperial).
Published course figure shown as fact; the student's profile gives a Reach / Possible / Strong band with reasons."""
import json

def pts(offer):
    o = offer.replace(' ', '')
    n = o.count('A*'); o = o.replace('A*', '')
    return n * 3 + o.count('A') * 2 + o.count('B') * 1

GRADES = [['9','A*A*A*'],['8','A*A*A'],['7','A*AA'],['6','AAA'],['5','AAB'],['4','ABB'],['3','BBB or Lower']]
IB = [['9','44–45'],['8','42–43'],['7','40–41'],['6','38–39'],['4','Below 38']]

def spec(**k):
    C = [dict(c, p=pts(c['o'])) for c in k['courses']]
    first = k.get('default', C[0]['n'])
    compute = 'const C = ' + json.dumps(C) + r''';
const c = C.find(x => x.n === st.course) || C[0];
const mine = Number(st.qual === 'ib' ? st.ib : st.grades);
const diff = mine - c.p;
const R = [];
let sc = 0;
if (diff >= 1) { sc += 1; R.push({ a: 'Predicted Grades', n: 'Above the Typical Offer of ' + c.o, band: 'Strong', b: 'Above' }); }
else if (diff === 0) { R.push({ a: 'Predicted Grades', n: 'Meets the Typical Offer of ' + c.o, band: 'Possible', b: 'Meets' }); }
else { sc -= (diff <= -2 ? 3 : 2); R.push({ a: 'Predicted Grades', n: 'Below the Typical Offer of ' + c.o, band: 'Reach', b: 'Below' }); }
const G = { top: [1, 'Strong', 'Mostly 8–9'], mid: [0, 'Possible', 'Mostly 7s'], low: [-1, 'Reach', 'Mostly 6 or Below'] }[st.gcse];
sc += G[0]; R.push({ a: 'GCSEs', n: G[2], band: G[1] });
if (c.t) { const T = { strong: [1, 'Strong', 'Well Above Average'], ok: [0, 'Possible', 'Around Average'], weak: [-1, 'Reach', 'Below Average'], none: [0, 'Possible', 'Not Taken Yet'] }[st.test];
  sc += T[0]; R.push({ a: c.t + ' Score', n: T[2], band: T[1] }); }
else R.push({ a: 'Admissions Test', n: 'None for This Course', b: '—' });
if (c.r < 15) { sc -= 1; R.push({ a: 'Competition', n: 'Fewer Than 15 in 100 Applicants Succeed', band: 'Reach' }); }
const band = sc >= 2 ? 'Strong' : sc >= 0 ? 'Possible' : 'Reach';
const lead = { Strong: 'Your Profile Matches Successful Applicants. Even So, Many Strong Applicants Miss Out.', Possible: 'You’re in Range. Your Personal Statement, Reference & Any Test or Interview Will Decide It.', Reach: 'Worth a Try if You Love the Course, but Balance It With Safer Choices.' }[band];
return { title: c.n, band, lead,
 stats: [ { value: c.rs, label: c.rl, note: c.rn }, { value: c.o, label: 'Typical Offer', note: c.on || 'A-Levels' }, { value: c.t || 'None', label: 'Admissions Test', note: c.t ? '2027 Entry' : 'Check for College or Department Tasks' }, { value: band, label: 'Your Band', note: 'Reach · Possible · Strong' } ],
 rows: R, listTitle: 'Your Next Steps', list: k_next };
'''.replace('k_next', json.dumps(k['next_steps']))
    return dict(
        comp=k['comp'], slug=k['slug'], group=k['group'], crumb=k['crumb'], h1=k['h1'], sub=k['sub'],
        badges=k.get('badges', []) + ['2027 Entry'],
        note='Not a Prediction. We Show the Published Figure, Then How Your Profile Compares.',
        step1='Your Profile', step2='Where You Stand',
        fields=[
            dict(k='course', type='select', label=k.get('courseLabel', 'Course'), opts=[[c['n'], c['n']] for c in C]),
            dict(k='qual', type='chips', label='Qualification', opts=[['al', 'A-Levels'], ['ib', 'IB']]),
            dict(k='grades', type='select', label='Predicted A-Level Grades', opts=GRADES, when=['qual', ['al']]),
            dict(k='ib', type='select', label='Predicted IB Points', opts=IB, when=['qual', ['ib']]),
            dict(k='gcse', type='chips', label='GCSEs', opts=[['top', 'Mostly 8–9'], ['mid', 'Mostly 7s'], ['low', '6 or Below']]),
            dict(k='test', type='chips', label='Admissions Test (If Your Course Has One)', opts=[['strong', 'Well Above Average'], ['ok', 'Around Average'], ['weak', 'Below Average'], ['none', 'Not Taken Yet']]),
        ],
        init={'course': first, 'qual': 'al', 'grades': '8', 'ib': '7', 'gcse': 'top', 'test': 'none'},
        compute=compute, source=k['source'], sourceShort=k['sourceShort'],
        next=k['next'], nextTitle='Strengthen Your Application',
        prog=('UEP', 'Scores Get You Considered. Your Story Gets You Chosen.', 'UEP Builds a Signature Project & an Application That Sounds Like You.'),
        related=k['related'], faq=k['faq'], cta=k['cta'], meta=k['meta'])
