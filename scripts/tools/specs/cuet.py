F=["Agriculture & Allied","Commerce & Finance","Computer Science & Data","Design & Creative Arts","Economics","Education","Engineering & Technology","Health & Allied","Humanities & Social Sciences","Interdisciplinary & Liberal Arts","Languages & Literature","Law","Life Sciences","Management & Business","Mathematics & Statistics","Media & Journalism","Physical Sciences","Psychology","Sports & Physical Education","Tourism & Hospitality","Other / Specialist"]
spec=dict(comp='Cuet', slug='cuet', group='India Entrance & Admissions', crumb='CUET Hub',
 h1=('CUET Hub: ','Which Courses Can I Reach Through CUET?'), sub='6,600+ Programme Pathways From NTA’s 2026 Mapping. Check the Papers & Marks Each Needs.',
 badges=['NTA 2026 Mapping'], note='Always Confirm Eligibility on the University’s Own Admission Page Before Applying.',
 step1='Find Programmes', step2='Programmes',
 fields=[dict(k='fam', type='select', label='Course Area', opts=[[x,x] for x in F]),
  dict(k='q', type='text', label='University or Course (Optional)', ph='e.g. Delhi or Economics')],
 init={'fam':'Economics','q':''},
 compute=r'''
const q = (st.q || '').trim();
const j = H.get('/api/cuet/programmes?limit=12&family=' + encodeURIComponent(st.fam) + (q.length >= 3 ? '&search=' + encodeURIComponent(q) : ''));
const tc = (s) => String(s || '').toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\b(Of|And|The|In|For)\b/g, (m) => m.toLowerCase());
if (!j) return { title: 'Loading Programmes…', lead: '' };
if (j.error || !j.programmes) return { title: 'Programme Data Is Updating', lead: 'Please Try Again Shortly, or Check the NTA CUET Website.' };
const total = j.pagination ? j.pagination.total : j.programmes.length;
return { title: total.toLocaleString('en-IN') + ' Programmes', lead: 'Showing the First ' + j.programmes.length + '. Add a University or Course to Narrow It Down.',
 rows: j.programmes.map(p => ({ a: p.name, n: tc(p.institution && p.institution.name) + ' · Papers: ' + (p.cuetPapers || []).join(', '), b: p.minimumMarks ? 'Class XII: ' + p.minimumMarks + '%+' : 'See Source', bs: 'font-weight:700' })) };
''',
 source='NTA CUET (UG) 2026 Participating Universities & Programme Mappings, Compiled by Lurnable.',
 sourceShort='NTA’s 2026 CUET (UG) University & Programme Mappings, Linked to Each Official Source.',
 next=('Free · Next Guide','Entrance Exams Guide','Key Dates for Every Major Exam.','/entrance-exams','Open the Guide'), nextTitle='Plan Your CUET Papers',
 prog=('UEP','Choose Courses & Universities, With an Advisor.','UEP Helps You Pick Papers & Build a Strong Application.'),
 related=[('IIT Predictor','Which IIT Could I Get?','/iit-predictor'),('India Career ROI','Is It Worth the Cost?','/india-roi'),('Country Map','Study Abroad Options','/where-to-study')],
 faq=[('What Is CUET (UG)?','A National Entrance Test, Run by NTA, Used by Central & Many Other Universities for Undergraduate Admission.'),
  ('Which Papers Should I Take?','The Ones Your Chosen Programmes List. Each Programme Here Shows Its Papers.'),
  ('Is Meeting the Minimum Enough?','No. It Makes You Eligible; Admission Depends on Your CUET Score & the University’s Process.'),
  ('How Current Is This?','It Uses NTA’s 2026 Mapping. We Update It Each Year When NTA Publishes the New One.')],
 cta='Planning Your CUET Choices?',
 meta=('CUET Hub 2026 · Which Courses Can I Get Through CUET (UG)? · Lurnable','Search 6,600+ CUET (UG) programme pathways from NTA’s 2026 mapping by course area, university or course, with the CUET papers and Class XII marks each asks for. Free.'))
