// College profiles for /colleges/oxford/[id] and /colleges/cambridge/[id].
// Built from the approved college hub & selector data (checked 22 Dec 2026). Change it there and here together.
export type College = { id: string; n: string; loc: string; ug: number; central: boolean; acc: string; best: string; watch: string };
export const COLLEGES_CHECKED = "22 December 2026";
export const COLLEGES: Record<"oxford" | "cambridge", College[]> = {
 "oxford": [
  {
   "id": "balliol",
   "n": "Balliol College",
   "loc": "Broad Street — heart of central Oxford, beside the Bodleian",
   "ug": 399,
   "central": true,
   "acc": "All Years",
   "best": "Students who enjoy debate, academic intensity, and a strong sense of tradition mixed with political engagement.",
   "watch": "The intellectual combat culture can be exhausting. Students who want warmth, pastoral support, or simply to study quietly often find Balliol's environment alienating."
  },
  {
   "id": "christ_church",
   "n": "Christ Church",
   "loc": "St Aldate's — south of the High Street, near the river",
   "ug": 451,
   "central": false,
   "acc": "All Years",
   "best": "Students who want the quintessential Oxford experience, don't mind a slightly more formal atmosphere, and value name recognition.",
   "watch": "The wealth and tradition create social pressures. The grand scale can make it feel impersonal. Some students find the atmosphere socially stratified in ways that surprise them."
  },
  {
   "id": "magdalen",
   "n": "Magdalen College",
   "loc": "High Street / Magdalen Bridge — edge of the city, beside the Cherwell",
   "ug": 374,
   "central": false,
   "acc": "All Years",
   "best": "Students who want the full Oxford atmosphere without the political pressure of Balliol, who love nature and beauty alongside academic work.",
   "watch": "It's one of the most oversubscribed colleges. The beauty attracts applicants who may not suit the academic intensity — which is still very high."
  },
  {
   "id": "st_johns",
   "n": "St John's College",
   "loc": "St Giles' — north of the Bodleian, close to the University Parks",
   "ug": 425,
   "central": false,
   "acc": "All Years",
   "best": "Academically driven students who want the best resources Oxford can offer and are comfortable in a competitive atmosphere.",
   "watch": "Highly competitive atmosphere — the wealth and resources create pressure to achieve at a similarly elite level. The college can feel impersonal for sensitive students."
  },
  {
   "id": "hertford",
   "n": "Hertford College",
   "loc": "Catte Street — next to the Bodleian, Bridge of Sighs overhead",
   "ug": 374,
   "central": false,
   "acc": "All Years",
   "best": "Students who want Oxford without the old-school elitism — a genuinely welcoming college that punches above its weight academically.",
   "watch": "Hertford is not the most prestigious."
  },
  {
   "id": "keble",
   "n": "Keble College",
   "loc": "Parks Road — next to the University Museum of Natural History",
   "ug": 436,
   "central": false,
   "acc": "Three Years",
   "best": "Students who want a full Oxford social life — sport, clubs, events — while still achieving academically.",
   "watch": "The Victorian brick aesthetic divides opinion sharply. If you wanted medieval stone and traditional Oxford beauty, Keble will disappoint."
  },
  {
   "id": "merton",
   "n": "Merton College",
   "loc": "Merton Street — tucked behind the High Street, near Christ Church Meadow",
   "ug": 315,
   "central": false,
   "acc": "All Years",
   "best": "Students who want depth over breadth socially, love humanities, and want a genuine medieval Oxford experience.",
   "watch": "Small size and intense academic culture can feel claustrophobic. The closeted medieval atmosphere is wonderful for some and suffocating for others."
  },
  {
   "id": "new_college",
   "n": "New College",
   "loc": "Holywell Street — within the medieval city walls",
   "ug": 426,
   "central": false,
   "acc": "All Years",
   "best": "Students with genuine interest in music or the arts alongside academic work, who want a balanced college with deep historical character.",
   "watch": "Choral scholars dominate the social culture in a way some non-music students find exclusionary. The academic expectations are high across all subjects."
  },
  {
   "id": "lmh",
   "n": "Lady Margaret Hall (LMH)",
   "loc": "Norham Gardens — leafy North Oxford, 10 min walk from centre",
   "ug": 411,
   "central": true,
   "acc": "Three Years",
   "best": "Students who want a warm, inclusive college with excellent grounds — slightly less intense than central colleges but academically strong.",
   "watch": "North Oxford location means a longer walk or cycle to lectures. The relaxed atmosphere can make it feel less intensely Oxford compared to central colleges."
  },
  {
   "id": "wadham",
   "n": "Wadham College",
   "loc": "Parks Road — near the Science Area and University Parks",
   "ug": 443,
   "central": false,
   "acc": "All Years",
   "best": "Students who want a politically progressive, diverse, and inclusive environment, and who value activism and community.",
   "watch": "If you want traditional Oxford, Wadham will feel like a mismatch. The progressive culture is strong enough that students who disagree can feel uncomfortable."
  },
  {
   "id": "worcester",
   "n": "Worcester College",
   "loc": "Walton Street — west of the city centre, near the train station",
   "ug": 411,
   "central": true,
   "acc": "Three Years",
   "best": "Students who want great outdoor spaces and sports facilities, enjoy a more relaxed atmosphere, and don't need to be at the absolute centre.",
   "watch": "West of centre location is further than it sounds on rainy Oxford days."
  },
  {
   "id": "exeter",
   "n": "Exeter College",
   "loc": "Turl Street — the middle of everything, yards from the Bodleian",
   "ug": 344,
   "central": false,
   "acc": "Three Years (Usually A Fourth On Request)",
   "best": "Students interested in arts and humanities who want a central, social college with good connections and a literary legacy.",
   "watch": "Very popular — fierce competition at application for humanities."
  },
  {
   "id": "pembroke",
   "n": "Pembroke College",
   "loc": "St Aldate's — near Christ Church and the river",
   "ug": 366,
   "central": false,
   "acc": "Three Years",
   "best": "Central, friendly, strong in sciences and medicine. A reliable, unpretentious choice that consistently performs above the mid-table.",
   "watch": "Pembroke lacks the distinctive identity of Balliol, Magdalen, or Merton. If you want a college with a strong character or culture, Pembroke may feel generic."
  },
  {
   "id": "lincoln",
   "n": "Lincoln College",
   "loc": "Turl Street — adjacent to Exeter, steps from the Bodleian",
   "ug": 307,
   "central": false,
   "acc": "All Years",
   "best": "Students who prefer small community dynamics, enjoy humanities, and want to be centrally located without being at one of the large prestigious colleges.",
   "watch": "The small size magnifies everything — social drama, academic pressure, personality clashes. Lincoln rewards those who thrive in close communities."
  },
  {
   "id": "brasenose",
   "n": "Brasenose College",
   "loc": "Radcliffe Square — right beside the Radcliffe Camera and Bodleian",
   "ug": 382,
   "central": false,
   "acc": "All Years",
   "best": "Students who want a full social and sporting life alongside solid academics, in a prime central Oxford location.",
   "watch": "Brasenose has a laddish sporting culture that can feel exclusionary for students not into rowing or rugby. The name recognition is less than Balliol or Christ Church among non-Oxford audiences."
  },
  {
   "id": "corpus_christi_ox",
   "n": "Corpus Christi College",
   "loc": "Merton Street — quiet enclave between Merton and Christ Church",
   "ug": 244,
   "central": false,
   "acc": "All Years",
   "best": "Students who want the smallest, most intimate Oxford experience with deep classical and scientific heritage.",
   "watch": "The tiny scale means social life can feel claustrophobic and gossip travels fast. There is no hiding at Corpus — everyone knows everyone's business."
  },
  {
   "id": "jesus_ox",
   "n": "Jesus College",
   "loc": "Turl Street — between Lincoln and Exeter, heart of central Oxford",
   "ug": 376,
   "central": true,
   "acc": "All Years",
   "best": "Students who want a friendly, sociable college with strong science and engineering traditions and a central location.",
   "watch": "Jesus lacks the prestige and resources of Balliol, Christ Church, or St John's. The Welsh cultural identity gives it warmth but can feel exclusive to non-Welsh students in subtle ways."
  },
  {
   "id": "queens_ox",
   "n": "The Queen's College",
   "loc": "High Street — the striking baroque façade on the High Street",
   "ug": 333,
   "central": false,
   "acc": "All Years",
   "best": "Students who want imposing architecture, a strong classical and philosophical tradition, and a slightly quieter application process.",
   "watch": "The academic intensity is high and supervision expectations demanding."
  },
  {
   "id": "trinity_ox",
   "n": "Trinity College",
   "loc": "Broad Street — between Balliol and St John's, next to the Bodleian",
   "ug": 307,
   "central": false,
   "acc": "All Years",
   "best": "Students who value grand architecture, a beautiful garden setting, and a strong humanities tradition in the centre of Oxford.",
   "watch": "Trinity Oxford is often confused with Trinity Cambridge (no relation) and lacks the iconic identity of Christ Church or Balliol. The traditional atmosphere, while comfortable for many, can feel conservative."
  },
  {
   "id": "univ",
   "n": "University College",
   "loc": "High Street — the oldest Oxford college, right on the High",
   "ug": 401,
   "central": false,
   "acc": "All Years",
   "best": "Students who want deep historical prestige, a central High Street location, and the weight of being at Oxford's founding institution.",
   "watch": "Univ has a mid-table reputation it doesn't fully deserve. The traditional feel and size (400+ undergrads) means it can feel anonymous."
  },
  {
   "id": "st_edmunds_hall",
   "n": "St Edmund Hall",
   "loc": "Queen's Lane — sandwiched between Queen's College and New College",
   "ug": 378,
   "central": false,
   "acc": "All Years",
   "best": "Students who want to be competitive in sport, enjoy a friendly unpretentious atmosphere, and are interested in medicine, law or geography.",
   "watch": "Sport dominates the social culture. If you're not interested in competitive athletics, you may feel out of place in the Teddy Hall ecosystem."
  },
  {
   "id": "st_peters",
   "n": "St Peter's College",
   "loc": "New Inn Hall Street — minutes from the covered market and Cornmarket",
   "ug": 353,
   "central": false,
   "acc": "First Year And One Other Year",
   "best": "Students who want central Oxford without the elitism of older colleges, and who value an inclusive, diverse community.",
   "watch": "St Peter's is one of Oxford's least wealthy colleges, which shows in some facilities."
  },
  {
   "id": "st_annes",
   "n": "St Anne's College",
   "loc": "Woodstock Road — five minutes north of the centre",
   "ug": 425,
   "central": true,
   "acc": "First Year And One Other Year",
   "best": "Students who want a large, diverse, friendly college with modern facilities and a strong commitment to equality and inclusion.",
   "watch": "North Oxford location means a longer walk or cycle to some faculties. St Anne's lacks the medieval aesthetic — modern and functional rather than architecturally inspiring."
  },
  {
   "id": "st_hildas",
   "n": "St Hilda's College",
   "loc": "Cowley Place — on the Cherwell riverside, south of Magdalen",
   "ug": 414,
   "central": false,
   "acc": "All Years",
   "best": "Students who want a beautiful riverside setting, a warm community, and strong humanities provision.",
   "watch": "East of centre location. The late co-ed transition means some cultural residue from its all-female history that some students find charming and others find dated."
  },
  {
   "id": "st_hughs",
   "n": "St Hugh's College",
   "loc": "St Margaret's Road — leafy North Oxford, 15 min walk from centre",
   "ug": 389,
   "central": true,
   "acc": "All Years",
   "best": "Students who want a quieter north Oxford setting, excellent garden space, and strong sciences or law provision.",
   "watch": "Far north Oxford — the distance from the city centre is the defining physical fact about St Hugh's. Some students find the separation peaceful; others find it isolating, particularly in winter."
  },
  {
   "id": "somerville",
   "n": "Somerville College",
   "loc": "Woodstock Road — north of St John's, leafy setting near University Parks",
   "ug": 408,
   "central": false,
   "acc": "All Years",
   "best": "Students drawn to a college with a powerful history of educating world leaders — especially in sciences, PPE, and law.",
   "watch": "The north-central location is a longer walk than Balliol or Christ Church."
  },
  {
   "id": "mansfield",
   "n": "Mansfield College",
   "loc": "Mansfield Road — near the Bodleian and University Parks",
   "ug": 239,
   "central": false,
   "acc": "All Years",
   "best": "Students who want a small, welcoming college that actively works to remove barriers to Oxford for all backgrounds.",
   "watch": "Mansfield is small, relatively young, and lacks some of the resources of wealthier colleges."
  },
  {
   "id": "st_catz",
   "n": "St Catherine's College",
   "loc": "Manor Road — just past Magdalen, minutes from the Botanic Garden",
   "ug": 479,
   "central": false,
   "acc": "Three Years",
   "best": "Science and engineering students who want a large, sporty, socially active college with unique modernist design.",
   "watch": "East of centre, near Magdalen — not the most central. The modernist architecture is polarising. Students expecting medieval Oxford will be surprised."
  },
  {
   "id": "regents_park",
   "n": "Regent's Park College",
   "loc": "Pusey Street — beside the Ashmolean Museum",
   "ug": 110,
   "central": false,
   "acc": "First Year And One Other Year",
   "best": "Students with a theological or ministry vocation who want to study in Oxford's full academic environment.",
   "watch": ""
  },
  {
   "id": "oriel",
   "n": "Oriel College",
   "loc": "Oriel Square — near Christ Church, off the High Street",
   "ug": 311,
   "central": false,
   "acc": "All Years",
   "best": "Students who like traditional Oxford aesthetics, want to row seriously, and prefer a smaller, tighter community.",
   "watch": "The traditional atmosphere can feel conservative. Small size limits social diversity."
  }
 ],
 "cambridge": [
  {
   "id": "trinity",
   "n": "Trinity College",
   "loc": "Trinity Street — centre of Cambridge, next to the Wren Library",
   "ug": 700,
   "central": true,
   "acc": "First year in college guaranteed. Year 2–3 in college-owned properties.",
   "best": "Exceptional students who want the most prestigious Cambridge experience and can handle the expectation of being among the best.",
   "watch": "The pressure is real. Trinity's reputation creates an atmosphere where comparison is constant. Students who need pastoral warmth can feel lost in the scale."
  },
  {
   "id": "kings",
   "n": "King's College",
   "loc": "King's Parade — in the very heart of Cambridge, fronting the parade",
   "ug": 420,
   "central": false,
   "acc": "First year guaranteed. Years 2–3 in college-managed flats.",
   "best": "Students who want beauty, a progressive community, and intellectual depth. Also ideal for anyone serious about music.",
   "watch": "King's high application numbers mean tougher competition. Some find the progressive culture very homogeneous in a different direction — everyone agrees, nobody debates."
  },
  {
   "id": "st_johns",
   "n": "St John's College",
   "loc": "St John's Street — adjacent to Trinity, north of the Cam",
   "ug": 600,
   "central": false,
   "acc": "All four years can typically be accommodated in college.",
   "best": "Students who want excellence in resources and sport alongside serious academics. A well-rounded top-tier choice.",
   "watch": "It can feel competitive and slightly anonymous given its size. Some students feel St John's lacks a singular identity — it's excellent at everything but distinctive in nothing."
  },
  {
   "id": "pembroke",
   "n": "Pembroke College",
   "loc": "Trumpington Street — south of King's, near the Fitzwilliam Museum",
   "ug": 420,
   "central": false,
   "acc": "First year guaranteed in college.",
   "best": "Students who want consistently strong academics in a supportive, non-hypercompetitive environment — especially scientists.",
   "watch": "Pembroke won't give you Trinity's prestige or John's resources. If name recognition at formal dinners matters, you may feel overlooked."
  },
  {
   "id": "emma",
   "n": "Emmanuel College",
   "loc": "St Andrew's Street — central, near the bus station",
   "ug": 480,
   "central": true,
   "acc": "All years can typically find college or managed accommodation.",
   "best": "Students who want to be genuinely happy at Cambridge — a warm community, good facilities, and no pretension.",
   "watch": "If you want edge and intensity, Emma may feel too comfortable. The relaxed atmosphere can make it harder to push yourself academically."
  },
  {
   "id": "clare",
   "n": "Clare College",
   "loc": "Trinity Lane — between King's and Trinity, backing onto the Backs",
   "ug": 440,
   "central": false,
   "acc": "First year guaranteed. Upper years in Clare Hall or nearby.",
   "best": "Students who love history, want beautiful surroundings, and value a strong music or arts community alongside serious academics.",
   "watch": "Extremely popular — one of Cambridge's most oversubscribed colleges, which means fierce competition at application. The beauty attracts applicants who may not fit the community."
  },
  {
   "id": "churchill",
   "n": "Churchill College",
   "loc": "Storey's Way — 15 min walk west of the city centre",
   "ug": 490,
   "central": true,
   "acc": "All four years can usually be accommodated in college.",
   "best": "STEM students who prefer modern, functional environments and want to be surrounded almost entirely by scientists and engineers.",
   "watch": "The campus is 15 minutes from the centre. If you want medieval courts, punting outside your door, and central Cambridge life, Churchill's location is a genuine tradeoff."
  },
  {
   "id": "downing",
   "n": "Downing College",
   "loc": "Regent Street — south of the city centre, near the science site",
   "ug": 440,
   "central": true,
   "acc": "First year guaranteed in college.",
   "best": "Students who want a distinctive aesthetic, strong law programme, and a more relaxed but still high-achieving atmosphere.",
   "watch": "Location south of the city centre can feel disconnected."
  },
  {
   "id": "fitzwilliam",
   "n": "Fitzwilliam College",
   "loc": "Huntingdon Road — northwest of the city centre, modern campus",
   "ug": 520,
   "central": true,
   "acc": "First year in college. Upper years in college-managed housing.",
   "best": "Students from non-traditional backgrounds who want Cambridge without the old-money atmosphere. Genuinely meritocratic culture.",
   "watch": "Modern campus west of the city feels distant from central Cambridge life. Some students feel the college lacks historic identity."
  },
  {
   "id": "queens",
   "n": "Queens' College",
   "loc": "Queens' Lane — between King's and Silver Street, on the Cam",
   "ug": 500,
   "central": false,
   "acc": "First year in college. Upper years in college-managed properties.",
   "best": "Students who want a centrally located, well-rounded college with genuine history — a solid all-rounder choice.",
   "watch": "Its popularity means it's extremely competitive. Erasmus lived here — but the medieval atmosphere means some rooms can be cold and cramped in winter."
  },
  {
   "id": "peterhouse",
   "n": "Peterhouse",
   "loc": "Trumpington Street — oldest and smallest, south of King's",
   "ug": 250,
   "central": false,
   "acc": "First year guaranteed in college.",
   "best": "Students who want the smallest, most intimate Oxbridge college experience with deep historical roots.",
   "watch": "Social life can feel claustrophobic given the tiny community. Social dynamics in a cohort of 250 are intensely observable."
  },
  {
   "id": "girton",
   "n": "Girton College",
   "loc": "Huntingdon Road — 3km north of Cambridge city centre",
   "ug": 560,
   "central": true,
   "acc": "All four years can typically be accommodated in college.",
   "best": "Students who love sport, want excellent facilities, and don't mind a longer commute in exchange for space and grounds.",
   "watch": "3km from the city centre — this is the defining fact about Girton. You will cycle in Cambridge's weather. The distance creates community, but some students feel cut off."
  },
  {
   "id": "robinson",
   "n": "Robinson College",
   "loc": "Grange Road — west of the city centre, near the University Library",
   "ug": 320,
   "central": true,
   "acc": "First year guaranteed. Upper years in college-managed accommodation.",
   "best": "Students who prefer modern design, sustainability-focused environment, and a less competitive internal atmosphere.",
   "watch": "Robinson is overlooked and underestimated — which can make it feel slightly anonymous. The modern design divides opinion; some find it inspiring, others sterile."
  },
  {
   "id": "selwyn",
   "n": "Selwyn College",
   "loc": "Grange Road — adjacent to the Sidgwick humanities site",
   "ug": 420,
   "central": false,
   "acc": "First year in college. Upper years in college-managed properties.",
   "best": "Students who value warmth and community, especially those interested in arts, music, or humanities.",
   "watch": "West Cambridge location means a walk to central university buildings. Strong pastoral culture can feel intense for students who prefer anonymity."
  },
  {
   "id": "christs",
   "n": "Christ's College",
   "loc": "St Andrew's Street — central Cambridge, near the market square",
   "ug": 430,
   "central": true,
   "acc": "First year in college. Upper years in college-managed properties.",
   "best": "Central, strong for science, with a beautiful garden (heated pool included).",
   "watch": "If you're not, the culture can feel misaligned."
  },
  {
   "id": "corpus_christi_cam",
   "n": "Corpus Christi College",
   "loc": "Trumpington Street — between King's and Pembroke, right on the main tourist strip",
   "ug": 350,
   "central": false,
   "acc": "First year guaranteed in college.",
   "best": "Students interested in humanities and arts who want an intimate, historically atmospheric college with deep literary connections.",
   "watch": "Small size and intimate drama culture can feel parochial. If you want a large, buzzing community, Corpus is not it."
  },
  {
   "id": "gonville_caius",
   "n": "Gonville & Caius College",
   "loc": "Trinity Street — between Trinity and King's, heart of Cambridge",
   "ug": 540,
   "central": false,
   "acc": "First year in college. Upper years in college-managed properties.",
   "best": "Science and medicine students who want a prestigious, centrally located, historically rich college with outstanding academic performance.",
   "watch": "The intense academic culture, particularly in medicine and natural sciences, creates quiet competition that some students find suffocating. If you are not a scientist, the college's identity may feel like it was built for others."
  },
  {
   "id": "jesus_cam",
   "n": "Jesus College",
   "loc": "Jesus Lane — east of the city centre, spacious grounds",
   "ug": 490,
   "central": true,
   "acc": "First year in college. Upper years in college-managed properties.",
   "best": "Students who want excellent facilities, spacious grounds, and a well-rounded Cambridge experience without being at the most intense colleges.",
   "watch": "Jesus can feel comfortable to the point of complacency. Students who need intense competition to push themselves sometimes find the relaxed culture too forgiving."
  },
  {
   "id": "magdalene_cam",
   "n": "Magdalene College",
   "loc": "Magdalene Street — north of the Cam, the last college before the river",
   "ug": 350,
   "central": false,
   "acc": "First year guaranteed in college. Upper years in managed properties.",
   "best": "Cambridge's most central riverside college — punts practically from your door. Strong humanities tradition with a warm, intimate community.",
   "watch": "Magdalene has a reputation (historical and fading) for being a traditional, occasionally laddish environment. The male-only tradition ended only in 1988 — social culture has evolved significantly but the echo remains."
  },
  {
   "id": "newnham",
   "n": "Newnham College",
   "loc": "Sidgwick Avenue — near the humanities faculty buildings and Backs",
   "ug": 400,
   "central": false,
   "acc": "All four years typically accommodated in college — rare in Cambridge.",
   "best": "Female students who want a women-only academic environment with excellent pastoral support and strong humanities provision.",
   "watch": "The single-sex environment is Newnham's defining feature — students who want a mixed social environment within their college must look elsewhere. The culture is wonderfully collegiate but can feel insular for students who prefer to stay anonymous."
  },
  {
   "id": "st_catharines",
   "n": "St Catharine's College",
   "loc": "Trumpington Street — adjacent to King's, right in the heart of Cambridge",
   "ug": 450,
   "central": false,
   "acc": "First year in college. Upper years in managed houses.",
   "best": "Students who want a central, well-rounded college without the most intense competitive pressure — strong across all subjects.",
   "watch": "If prestige or historical beauty is important to you, St Catharine's may feel like a consolation prize it isn't."
  },
  {
   "id": "trinity_hall",
   "n": "Trinity Hall",
   "loc": "Trinity Lane — between Clare and Trinity, on the Backs",
   "ug": 350,
   "central": false,
   "acc": "First year guaranteed. Upper years in college-managed properties.",
   "best": "Law students especially — one of the most respected law traditions in Cambridge. Also ideal for those who want small community dynamics with Backs access.",
   "watch": "Trinity Hall's identity is almost entirely defined by law — if you're not studying law, you may feel like a guest in someone else's house. The size (400 undergrads) also limits social variety."
  },
  {
   "id": "sidney_sussex",
   "n": "Sidney Sussex College",
   "loc": "Sidney Street — central Cambridge, near the market and shopping",
   "ug": 340,
   "central": true,
   "acc": "First year in college. Upper years in managed properties.",
   "best": "Students who want a friendly, central college that's slightly under the radar — potentially better odds and a strong community.",
   "watch": "Sidney Sussex lacks a distinctive academic identity — it's reliably good across subjects without being exceptional in any. Students who want the excitement of a specialist college may find Sidney pleasant but uninspiring."
  },
  {
   "id": "homerton",
   "n": "Homerton College",
   "loc": "Hills Road — south of the city centre, 20 min walk",
   "ug": 600,
   "central": true,
   "acc": "All four years can typically be accommodated in college — excellent value.",
   "best": "Students who want excellent facilities, all-year accommodation, and a more relaxed atmosphere — willing to trade central location for space and value.",
   "watch": "Homerton is 2km south of the city centre — you will cycle everywhere. It does not yet have the prestige of older colleges, and some students feel the distance from central Cambridge creates a slightly separate experience."
  },
  {
   "id": "lucy_cavendish",
   "n": "Lucy Cavendish College",
   "loc": "Lady Margaret Road — north of the city, quiet residential area",
   "ug": 200,
   "central": false,
   "acc": "All years typically accommodated in college.",
   "best": "Mature female students, women returning to education after a career break, or mature men (21+) who want a supportive small-college environment.",
   "watch": ""
  },
  {
   "id": "murray_edwards",
   "n": "Murray Edwards College",
   "loc": "Huntingdon Road — north of the city, near Fitzwilliam",
   "ug": 380,
   "central": false,
   "acc": "All four years guaranteed accommodation in college.",
   "best": "Female students who want a women-only environment, strong community support, and connection to a powerful arts collection.",
   "watch": ""
  }
 ]
};
