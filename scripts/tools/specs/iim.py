import json
M=[('IIM Ahmedabad',95),('IIM Bangalore',85),('IIM Calcutta',85),('IIM Lucknow',90),('IIM Indore',90),('IIM Kozhikode',85),('IIM Mumbai',85)]
spec=dict(comp='IimPredictor', slug='iim-predictor', group='India Entrance & Admissions', crumb='IIM Predictor',
 h1=('IIM Predictor: ','Possible IIM Routes for My CAT Score'), sub='Your CAT Percentile Against Each IIM’s Published Minimum for Shortlisting.',
 badges=['Published IIM Minimums'], note='Meeting a Minimum Doesn’t Mean a Call. Real Shortlists Usually Go Higher.',
 step1='Your CAT Score', step2='Where You Clear the Minimum',
 fields=[dict(k='pct', type='number', label='CAT Overall Percentile', ph='e.g. 96.5', hint='General Category. Other Categories Have Lower Minimums.'),
  dict(k='sec', type='chips', label='Lowest Sectional Percentile', opts=[['90','90 or Above'],['85','85–89'],['80','80–84'],['70','Below 80']])],
 init={'pct':96,'sec':'85'},
 compute='const M = '+json.dumps(M)+r''';
const p = st.pct === '' ? 0 : st.pct; const s = Number(st.sec);
const rows = M.map(([n, m]) => ({ a: n, n: 'Published Overall Minimum: ' + m, band: p >= m && s >= 85 ? 'Possible' : p >= m ? 'Reach' : 'Reach', b: p >= m ? (s >= 85 ? 'Clears Minimum' : 'Check Sectionals') : 'Below Minimum' }));
rows.forEach(r => { r.bs = r.b === 'Clears Minimum' ? H.bandStyle('Possible') : H.bandStyle('Reach'); });
const n = rows.filter(r => r.b === 'Clears Minimum').length;
return { title: p > 0 ? n + ' of 7 IIMs: Minimum Cleared' : 'Enter Your Percentile', lead: 'Shortlists Also Weigh Class 10 & 12 Marks, Your Degree, Work Experience & Diversity.', rows,
 listTitle: 'Before You Apply', list: [ 'Read Each IIM’s Admission Policy: Weightings Differ.', 'Check Sectional Minimums, Not Just Overall.', 'Apply Widely: Newer IIMs Shortlist Through the Common Process.' ] };
''',
 source='Each IIM’s Published Admission Policy for the 2026–28 Batch (IIM Ahmedabad: 2027–29); General Category Minimums.',
 sourceShort='Each IIM’s Own Admission Policy: Published Minimum CAT Percentiles for the General Category.',
 next=('Free · Next Tool','IIM Observatory','How IIM Undergraduate Routes Compare.','/iim-observatory','Open the Tool'), nextTitle='Plan Your MBA Route',
 prog=('Advisory','Plan Your Next Move, With an Advisor.','Our Advisors Help You Compare MBA Routes in India & Abroad.'),
 related=[('Entrance Exams Guide','Which Exams Matter?','/entrance-exams'),('India Career ROI','Is It Worth the Cost?','/india-roi'),('IIT Predictor','Which IIT Could I Get?','/iit-predictor')],
 faq=[('Does Clearing the Minimum Mean I’ll Get a Call?','No. It Only Makes You Eligible. Real Shortlists Usually Go Higher.'),
  ('How Many IIMs Are There?','21. We Show the Seven Whose Minimums We’ve Checked; We’re Adding More.'),
  ('What Else Counts?','Class 10 & 12 Marks, Your Degree, Work Experience & Diversity, Weighted Differently by Each IIM.'),
  ('What About Other Categories?','Minimums Are Lower for EWS, NC-OBC, SC, ST & PwD. Check Each IIM’s Policy.')],
 cta='Planning an MBA?',
 meta=('IIM Predictor · CAT Percentile vs Each IIM’s Published Minimum · Lurnable','Check your CAT percentile against the published minimum percentiles for IIM Ahmedabad, Bangalore, Calcutta, Lucknow, Indore, Kozhikode and Mumbai. Free, no sign-up.'))
