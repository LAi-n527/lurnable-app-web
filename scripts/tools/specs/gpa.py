spec=dict(comp='Gpa', slug='gpa-converter', group='Universities & Admissions', crumb='GPA Converter',
 h1=('GPA Converter: ','UK Degree Classes, US GPA & Indian Marks'), sub='A 2:1 Is Roughly a 3.3–3.6 GPA. Convert Any Grade in Seconds.',
 badges=['UK · US · India'], note='A Common Guide, Not an Official Conversion. Each University Sets Its Own Equivalents.',
 step1='Your Grade', step2='Equivalent Grades',
 fields=[dict(k='sys', type='chips', label='I Have', opts=[['uk','UK Mark (%)'],['us','US GPA (4.0)'],['in','Indian Marks (%)'],['cg','Indian CGPA (10)']]),
  dict(k='val', type='number', label='Your Grade', ph='e.g. 65', hint='A Percentage, a GPA Out of 4.0 or a CGPA Out of 10.')],
 init={'sys':'uk','val':65},
 compute=r'''
const T = [
 { c: 'First Class (1st)', uk: '70%+', us: '3.7–4.0', ind: '70%+', cg: '8.0–10' },
 { c: 'Upper Second (2:1)', uk: '60–69%', us: '3.3–3.6', ind: '60–69%', cg: '6.5–7.9' },
 { c: 'Lower Second (2:2)', uk: '50–59%', us: '3.0–3.2', ind: '50–59%', cg: '5.5–6.4' },
 { c: 'Third Class (3rd)', uk: '40–49%', us: '2.5–2.9', ind: '40–49%', cg: '4.0–5.4' } ];
const x = st.val === '' ? 0 : st.val;
const cut = { uk: [70, 60, 50, 40], in: [70, 60, 50, 40], us: [3.7, 3.3, 3.0, 2.5], cg: [8, 6.5, 5.5, 4] }[st.sys];
let i = cut.findIndex(c => x >= c); const below = i < 0; if (below) i = 3;
const r = T[i];
return { title: below ? 'Below a Third' : r.c, lead: below ? 'Below the Usual Pass Mark for a UK Honours Degree.' : 'Your Grade Is Roughly Equal To:',
 stats: [ { value: r.uk, label: 'UK Mark', note: r.c }, { value: r.us, label: 'US GPA', note: 'Out of 4.0' }, { value: r.ind, label: 'Indian Marks', note: 'Many UK Universities Accept Lower From Top Institutions' }, { value: r.cg, label: 'Indian CGPA', note: 'Out of 10; Varies by University' } ],
 rows: T.map((t, j) => ({ a: t.c, n: 'UK ' + t.uk + ' · India ' + t.ind + ' · CGPA ' + t.cg, b: 'GPA ' + t.us, bs: j === i && !below ? 'background:#1e174d;color:#fff;border-radius:99px;padding:6px 12px;font:800 13px Figtree,sans-serif' : 'font-weight:800' })) };
''',
 source='Common UK, US & Indian Grade Equivalents Used in University Admissions.',
 sourceShort='Commonly Used Equivalents. Each University Publishes Its Own: Always Check the Course Page.',
 next=('Free · Next Tool','UCAS Points Calculator','Turn A-Levels, BTECs or the IB Into Points.','/ucas-points-calculator','Open the Calculator'), nextTitle='Know Where You Stand',
 prog=('UEP','Applying Abroad? Plan It With an Advisor.','UEP Helps You Choose Universities Where Your Grades Fit.'),
 related=[('Ivy League Calculator','How Do I Compare?','/ivy-calculator'),('Country Map','Where Should I Study?','/where-to-study'),('Cost of Living','City by City','/cost-of-living')],
 faq=[('What Is a 2:1 in GPA?','Roughly 3.3–3.6 on the US 4.0 Scale.'),('What Is a First in GPA?','Roughly 3.7–4.0.'),
  ('What Is 65% in GPA?','A UK Mark of 65% Is a 2:1, Roughly 3.3–3.6 GPA.'),
  ('How Do UK Universities Read Indian Marks?','Many Treat 60–65% From a Top-Ranked Indian University as a 2:1. Each Sets Its Own Rule.'),
  ('Is This Official?','No Single Official Scale Exists. Use It as a Guide & Check Each University.')],
 cta='Applying With International Grades?',
 meta=('GPA Converter · 2:1 = 3.3–3.6 GPA · UK Degree Class, US GPA & Indian Marks · Lurnable','Convert UK degree classes and marks, US GPA, Indian percentages and CGPA. A First is roughly 3.7–4.0, a 2:1 3.3–3.6 and a 2:2 3.0–3.2. Free, instant, no sign-up.'))
