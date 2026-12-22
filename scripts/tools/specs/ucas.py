AL=[['56','A*'],['48','A'],['40','B'],['32','C'],['24','D'],['16','E'],['0','None']]
EPQ=[['28','A*'],['24','A'],['20','B'],['16','C'],['12','D'],['8','E'],['0','None']]
BT=[['168','D*D*D*'],['160','D*D*D'],['152','D*DD'],['144','DDD'],['128','DDM'],['112','DMM'],['96','MMM'],['80','MMP'],['64','MPP'],['48','PPP']]
HL=[['56','7'],['48','6'],['32','5'],['24','4'],['12','3'],['0','2 or Below']]
SL=[['28','7'],['24','6'],['16','5'],['12','4'],['6','3'],['0','2 or Below']]
f=[dict(k='q', type='chips', label='Qualification', opts=[['al','A-Levels'],['bt','BTEC Extended Diploma'],['ib','IB']])]
for i in range(1,5): f.append(dict(k=f'a{i}', type='select', label=f'A-Level {i}', opts=AL, when=['q',['al']]))
f.append(dict(k='epq', type='select', label='Extended Project (EPQ)', opts=EPQ, when=['q',['al']]))
f.append(dict(k='bt', type='select', label='BTEC Extended Diploma Grade', opts=BT, when=['q',['bt']]))
for i in range(1,4): f.append(dict(k=f'h{i}', type='select', label=f'Higher Level Subject {i}', opts=HL, when=['q',['ib']]))
for i in range(1,4): f.append(dict(k=f's{i}', type='select', label=f'Standard Level Subject {i}', opts=SL, when=['q',['ib']]))
spec=dict(comp='Ucas', slug='ucas-points-calculator', group='Universities & Admissions', crumb='UCAS Points Calculator',
 h1=('UCAS Points Calculator: ','How Many Points Do I Have?'), sub='Turn A-Levels, BTECs or the IB Into UCAS Tariff Points.',
 badges=['Official UCAS Tariff'], note='Many Universities Make Offers in Grades, Not Points. Check Each Course.',
 step1='Your Grades', step2='Your Points',
 fields=f, init={'q':'al','a1':'48','a2':'48','a3':'40','a4':'0','epq':'0','bt':'144','h1':'48','h2':'48','h3':'32','s1':'24','s2':'24','s3':'16'},
 compute=r'''
const v = (k) => Number(st[k] || 0);
const tot = st.q === 'al' ? v('a1') + v('a2') + v('a3') + v('a4') + v('epq') : st.q === 'bt' ? v('bt') : v('h1') + v('h2') + v('h3') + v('s1') + v('s2') + v('s3');
const O = [['AAA', 144], ['AAB', 136], ['ABB', 128], ['BBB', 120], ['BBC', 112], ['CCC', 96]];
const reach = O.filter(o => tot >= o[1]).map(o => o[0]);
return { title: tot + ' UCAS Points', lead: reach.length ? 'That’s Equal to or Above ' + reach[0] + ' at A-Level (' + O.find(o => o[0] === reach[0])[1] + ' Points).' : 'Below CCC (96 Points). Foundation Years & Apprenticeships Are Worth a Look.',
 barsTitle: 'Compared With Common A-Level Offers', bars: [['You', tot]].concat(O).map(([l, p]) => ({ label: l === 'You' ? 'Your Total' : l + ' (' + p + ')', value: String(p), bar: H.barStyle(p, Math.max(tot, 168), l === 'You' ? '#4f46e5' : '#c9c3ec') })) };
''',
 source='UCAS Tariff Tables (A-Level, EPQ, BTEC National Extended Diploma, IB Higher & Standard Level).',
 sourceShort='The Official UCAS Tariff Tables.',
 next=('Free · Next Guide','Admission Chances Guide','Find the Right Calculator for Your Universities.','/admission-calculator','Open the Guide'), nextTitle='Find Courses That Fit',
 prog=('UEP','Choose Where to Apply, With an Advisor.','UEP Helps You Build a Balanced List of Five UCAS Choices.'),
 related=[('Oxford Calculator','Compare Oxford','/oxford-calculator'),('GPA Converter','Grades Around the World','/gpa-converter'),('Student Finance','What You Can Borrow','/student-finance-calculator')],
 faq=[('How Many UCAS Points Is AAA?','144 Points. An A* Is 56, an A Is 48 & a B Is 40.'),
  ('Does the EPQ Count?','Yes. An A* in the EPQ Is Worth 28 Points.'),
  ('How Does the IB Count?','Each Higher & Standard Level Subject Has Its Own Points. A 7 at Higher Level Is 56.'),
  ('Do All Universities Use Points?','No. Many, Including Most Selective Ones, Make Offers in Grades.')],
 cta='Not Sure Where to Apply?',
 meta=('UCAS Points Calculator · A-Level, BTEC & IB Tariff Points · Lurnable','Add up your UCAS tariff points from A-levels, the EPQ, a BTEC Extended Diploma or IB Higher and Standard Level subjects, and compare with common offers like AAA (144) and ABB (128). Free.'))
