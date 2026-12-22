Q = [
 ("Where Would You Most Like to Work?", [
  ("lab","Research Lab","Deep Problems & Discoveries",{"pioneer":3,"technologist":1}),
  ("boardroom","Boardroom","Strategy & Big Decisions",{"strategist":3,"leader":1}),
  ("hospital","Hospital or Care Setting","Helping People Every Day",{"healer":3,"changemaker":1}),
  ("studio","Creative Studio","Ideas & Making Things",{"creator":3,"communicator":1}),
  ("court","Courtroom or Policy Arena","Argument, Justice & Rules",{"leader":3,"changemaker":2}),
  ("tech","Tech Company","Building Products, Fast",{"technologist":3,"strategist":1}),
  ("field","Out in the Community","Real People, Real Difference",{"changemaker":3,"healer":1}),
  ("startup","My Own Business","Risk & Ownership",{"entrepreneur":3,"strategist":1})]),
 ("What Comes Most Naturally to You?", [
  ("analytical","Working Things Out","Breaking Problems Down",{"strategist":3,"pioneer":2,"technologist":1}),
  ("creative","Fresh Ideas","Seeing What Others Miss",{"creator":3,"communicator":1}),
  ("scientific","Finding Out","Evidence & Experiments",{"pioneer":3,"technologist":2}),
  ("engineering","Building","Making Things Work",{"technologist":3,"strategist":1}),
  ("leading","Leading Others","Bringing People Together",{"leader":3,"changemaker":2}),
  ("communicating","Explaining & Storytelling","Words, Visuals & Ideas",{"creator":2,"communicator":3,"leader":1}),
  ("healing","Caring for People","Empathy & Patience",{"healer":3,"changemaker":1}),
  ("enterprising","Spotting Chances","Moving Before Others Do",{"entrepreneur":3,"leader":1})]),
 ("What Mark Do You Want to Leave?", [
  ("individual","Change One Life at a Time","Personal & Direct",{"healer":3,"creator":1}),
  ("policy","Change the Rules","Fix Problems at the Source",{"leader":3,"changemaker":2}),
  ("science","Push Science Forward","Add to What We Know",{"pioneer":3,"technologist":1}),
  ("culture","Shape Culture","Change How People Think & Feel",{"creator":3,"communicator":2}),
  ("economic","Build Something Valuable","Solve Problems People Pay For",{"strategist":3,"leader":1}),
  ("planet","Protect the Planet","Climate & Nature",{"changemaker":3,"pioneer":1}),
  ("technology","Advance Technology","Tools That Change Everything",{"technologist":3,"pioneer":1}),
  ("communities","Strengthen Communities","Local & Lasting",{"changemaker":3,"healer":1})]),
 ("What Does Your Life Need?", [
  ("earnings","Good Pay","Financial Security Matters",{"strategist":3}),
  ("balance","Balance","Time for Life Outside Work",{"healer":2,"creator":1}),
  ("mission","Purpose","Work That Means Something",{"changemaker":3,"healer":1}),
  ("intellectual","Challenge","Hard Problems, No Boredom",{"pioneer":3,"strategist":1}),
  ("global","Travel","Working Around the World",{"leader":2,"changemaker":1}),
  ("freedom","Independence","Making My Own Rules",{"entrepreneur":3,"creator":1}),
  ("security","Stability","A Steady, Secure Path",{"healer":2,"strategist":1}),
  ("autonomy","Creative Freedom","Work That Feels Like Me",{"creator":3,"communicator":2})]),
 ("What Would You Do Even Unpaid?", [
  ("problems","Tackle Big World Problems","Climate, Disease, Fairness",{"pioneer":3,"changemaker":2}),
  ("build","Build Something of My Own","My Idea, Made Real",{"entrepreneur":2,"creator":2,"strategist":1}),
  ("best","Be the Best at Something","Mastery & High Standards",{"pioneer":3,"strategist":2}),
  ("future","Make New Technology","AI, Biotech, Space",{"technologist":3,"pioneer":2}),
  ("education","Improve Education","Better Chances for Everyone",{"changemaker":3,"leader":2}),
  ("lives","Help People Get Well","Health & Care",{"healer":3,"changemaker":2}),
  ("stories","Tell Stories That Matter","Giving the Truth a Voice",{"creator":3,"communicator":2}),
  ("teams","Lead a Team to Win","Clubs, Projects & Events",{"leader":3,"strategist":1})]),
 ("Which Subjects Pull You Most?", [
  ("sciences","Sciences & Maths","Physics, Chemistry, Biology, Maths",{"pioneer":3,"technologist":2,"healer":1}),
  ("computing","Computing","Code, Data & AI",{"technologist":3,"entrepreneur":1}),
  ("health","Health Sciences","Biology, Chemistry, Psychology",{"healer":3,"pioneer":1}),
  ("business","Business & Economics","Markets, Money & Management",{"strategist":3,"entrepreneur":2}),
  ("arts","Arts, Design & Media","Art, Design, Film, Architecture",{"creator":3,"communicator":1}),
  ("humanities","Humanities","History, Politics, Psychology",{"changemaker":2,"leader":2,"communicator":1}),
  ("law","Law & Politics","Government & International Affairs",{"leader":3,"changemaker":2}),
  ("unsure","Not Sure Yet","That’s Completely Fine",{"entrepreneur":1,"pioneer":1})]),
]
T = {
 "pioneer":("The Pioneer","You Want to Know Why, & You Enjoy Problems Nobody Has Solved.",["Research Scientist","University Lecturer","R&D Engineer","Medical Researcher","Climate Scientist","Data Scientist"]),
 "technologist":("The Technologist","You Think in Systems & Love Building Things That Work.",["Software Engineer","AI Engineer","Product Manager","Systems Architect","Robotics Engineer","Cyber Security Analyst"]),
 "healer":("The Carer","You Care Most About People, & Want Your Work to Help Them Directly.",["Doctor","Nurse","Psychologist","Physiotherapist","Social Worker","Pharmacist"]),
 "creator":("The Creator","You Make Things That Move People: Designs, Stories & Films.",["UX Designer","Film Maker","Journalist","Brand Strategist","Architect","Game Designer"]),
 "strategist":("The Strategist","You Cut Through Complexity & Enjoy High-Stakes Decisions.",["Management Consultant","Investment Analyst","Economist","Policy Analyst","Operations Manager","Accountant"]),
 "entrepreneur":("The Entrepreneur","You Spot Gaps & Build. Uncertainty Doesn’t Put You Off.",["Start-Up Founder","Product Lead","Business Developer","Social Entrepreneur","Venture Investor","Marketing Lead"]),
 "changemaker":("The Changemaker","You Want to Fix Unfair Systems, From Inside or Outside.",["Policy Adviser","Charity Leader","Human Rights Lawyer","Diplomat","Sustainability Consultant","Urban Planner"]),
 "leader":("The Leader","You Bring People With You & Give a Group Direction.",["Lawyer","Civil Servant","Head Teacher","Military Officer","Sports Manager","Managing Director"]),
 "communicator":("The Communicator","You Make the Complicated Clear & the Important Felt.",["Journalist","Author","Speech Writer","PR Manager","Documentary Maker","Podcast Producer"]),
}
SUBJ = {"sciences":"Physics · Chemistry · Biology · Maths","computing":"Computer Science · Maths · Physics","health":"Biology · Chemistry · Psychology","business":"Economics · Maths · Business","arts":"Art & Design · English · Media","humanities":"History · Politics · Psychology","law":"History · Politics · English","unsure":"Maths · English · One Science · One You Enjoy"}
import json
qs=[{"t":t,"opts":[[i,l,d] for i,l,d,_ in o]} for t,o in Q]
scores={i:s for _,o in Q for i,_,_,s in o}
spec = dict(
 comp='Draft', slug='career-draft', group='Careers & Subjects', crumb='Career Draft',
 h1=('Career Draft: ','Which Career Type Am I?'),
 sub='Six Quick Picks. One Career Type, With Careers & Subjects to Explore.',
 badges=['6 Questions','2 Minutes'],
 note='A Fun Starting Point, Not an Assessment. For a Full Report, See Lurnable Atlas.',
 step1='Make Your Picks', step2='Your Career Type',
 fields=[dict(k='a', type='quiz', label='', qs=qs)],
 init={'a':[]},
 compute='const S = '+json.dumps(scores)+'; const T = '+json.dumps(T)+'; const SUBJ = '+json.dumps(SUBJ)+r''';
const A = st.a || [];
if (A.length < 6) return { title: 'Your Type Appears Here', lead: 'Answer All 6 Questions. It Takes About 2 Minutes.', list: [], listTitle: '' };
const tot = {}; A.forEach(id => Object.entries(S[id] || {}).forEach(([k, v]) => tot[k] = (tot[k] || 0) + v));
const order = Object.entries(tot).sort((x, y) => y[1] - x[1]);
const top = T[order[0][0]], next = T[order[1][0]];
return { title: top[0], lead: top[1], listTitle: 'Careers to Explore', list: top[2],
 rows: [ { a: 'Subjects to Look At', b: SUBJ[A[5]] || '' }, { a: 'Also Close To', b: next[0] } ] };
''',
 source='Lurnable’s Career Type Model (Six Questions, Nine Types).',
 sourceShort='Your Answers, Scored Against Nine Career Types.',
 next=('Paid · Opening Soon','Lurnable Atlas','A Full Report on Careers, Subjects, Courses & Universities.','/career-assessments','See Lurnable Atlas'),
 nextTitle='Go Deeper Than a Quiz',
 prog=('UCP','Find a Career That Fits, With an Advisor.','UCP Helps You Explore Careers & Choose Subjects With Confidence.'),
 related=[('Ambition Engine','Map the Path to a Goal','/ambition-engine'),('Subject Builder','Subjects to Degrees','/subject-builder'),('Post-GCSE Pathways','What Comes Next?','/post-gcse')],
 faq=[
  ('What Is Career Draft?','A Free Six-Question Game That Matches Your Picks to One of Nine Career Types.'),
  ('How Accurate Is It?','It’s a Starting Point for Ideas, Not a Test. Use It to Find Careers Worth Exploring.'),
  ('Is There a Best Type?','No. Every Type Leads to Good, Valuable Careers.'),
  ('What Should I Do Next?','Look Up Two Careers From Your List, or Try Lurnable Atlas for a Full Report.'),
 ],
 cta='Not Sure Which Career Fits?',
 meta=('Career Draft · Free Career Type Quiz for Students · Lurnable',
  'Six quick picks match you to one of nine career types, with careers and school subjects to explore. A free, two-minute career quiz for students. No sign-up.'),
)
