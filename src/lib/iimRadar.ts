// IIM undergraduate admissions: 2027 dates & last year's dates, for the Admissions Radar and the 2027 Guide.
// 2027 dates: checked 29 Dec 2026 against official sources only (IIM Indore IPM admissions page, announcement of
// 9 Nov 2026; IIMB UG Admissions FAQ 2026). Last year's dates (entry in 2026) come from the approved IIM Observatory
// data (reviewed 13 Aug 2026) and are shown only as last year's timing, never as 2027 dates.
export const RADAR_CHECKED = "29 December 2026";
export type Fam = "IIMB Test" | "IPMAT Indore" | "IPMAT Rohtak" | "JIPMAT" | "JEE" | "Own Route";
export type RadarRow = {
  fam: Fam; mode: "Residential" | "Online" | "Blended"; interview: "Yes" | "No" | "Check";
  state: "confirmed" | "test" | "awaited";
  now: [string, string][]; // 2027 steps confirmed by an official source
  last: [string, string][]; // last year's timing (entry in 2026)
};
const IPMAT_DAY: [string, string] = ["IPMAT Indore Test", "Saturday 24 April 2027 (Afternoon)"];
const IIMB_NOW: [string, string][] = [
  ["Applications", "Closed 15 October 2026"],
  ["Admissions Test", "Held 15 November 2026"],
  ["Test Results", "15 December 2026 (Tentative)"],
  ["Interviews", "2nd & 3rd Weeks of January 2027 (Tentative)"],
  ["Offers & Waitlist", "3rd Week of February 2027 (Tentative)"],
];
const L = (open: string, close: string, test: string, interview: string, offer: string): [string, string][] =>
  ([["Applications Opened", open], ["Applications Closed", close], ["Test", test], ["Interviews", interview], ["Offers", offer]] as [string, string][]).filter(([, v]) => v);
export const RADAR: Record<string, RadarRow> = {
  "iimb-bsc-economics": { fam: "IIMB Test", mode: "Residential", interview: "Yes", state: "confirmed", now: IIMB_NOW, last: [] },
  "iimb-bsc-data-sciences": { fam: "IIMB Test", mode: "Residential", interview: "Yes", state: "confirmed", now: IIMB_NOW, last: [] },
  "iimb-bba-dbe": { fam: "Own Route", mode: "Online", interview: "No", state: "awaited", now: [], last: L("13 April 2026", "30 June 2026", "26 July 2026 (IIMB DBE Test)", "", "") },
  "iim-indore-ipm": { fam: "IPMAT Indore", mode: "Residential", interview: "Yes", state: "test", now: [IPMAT_DAY], last: L("2 February 2026", "17 March 2026 (Extended)", "4 May 2026", "June 2026", "July 2026") },
  "iim-ranchi-ipm": { fam: "IPMAT Indore", mode: "Residential", interview: "Yes", state: "test", now: [IPMAT_DAY], last: L("20 February 2026", "12 April 2026", "4 May 2026 (IPMAT Indore)", "June 2026", "July 2026") },
  "iim-shillong-ipm": { fam: "IPMAT Indore", mode: "Residential", interview: "Yes", state: "test", now: [IPMAT_DAY], last: L("6 February 2026", "15 March 2026", "4 May 2026 (IPMAT Indore)", "June 2026", "July 2026") },
  "iim-amritsar-ipm": { fam: "IPMAT Indore", mode: "Residential", interview: "Yes", state: "test", now: [IPMAT_DAY], last: L("6 February 2026", "25 March 2026", "4 May 2026 (IPMAT Indore)", "June 2026", "July 2026") },
  "iim-sambalpur-bs-mpp": { fam: "IPMAT Indore", mode: "Residential", interview: "Check", state: "test", now: [IPMAT_DAY], last: L("March 2026", "April 2026", "4 May 2026 (IPMAT Indore)", "June 2026", "July 2026") },
  "iim-sirmaur-bms": { fam: "IPMAT Indore", mode: "Residential", interview: "Yes", state: "test", now: [IPMAT_DAY], last: L("6 February 2026", "25 April 2026", "4 May 2026 (IPMAT Indore)", "June 2026", "July 2026") },
  "iim-rohtak-ipm": { fam: "IPMAT Rohtak", mode: "Residential", interview: "Yes", state: "awaited", now: [], last: L("6 February 2026", "6 April 2026", "10 May 2026", "1st or 2nd Week of June 2026", "July 2026") },
  "iim-rohtak-ipl": { fam: "IPMAT Rohtak", mode: "Residential", interview: "Yes", state: "awaited", now: [], last: L("26 December 2025", "6 April 2026", "Depends on Route (CLAT: May 2026)", "June 2026", "July 2026") },
  "iim-jammu-ipm": { fam: "JIPMAT", mode: "Residential", interview: "No", state: "awaited", now: [], last: L("February 2026", "April 2026", "June 2026 (JIPMAT)", "", "July 2026") },
  "iim-bodh-gaya-ipm": { fam: "JIPMAT", mode: "Residential", interview: "No", state: "awaited", now: [], last: L("February 2026", "April 2026", "June 2026 (JIPMAT)", "", "July 2026") },
  "iim-lucknow-bs-ai": { fam: "JEE", mode: "Residential", interview: "Check", state: "awaited", now: [], last: L("June 2026", "July 2026", "May 2026 (JEE Advanced)", "July–August 2026", "August 2026") },
  "iim-mumbai-bs-digital": { fam: "JEE", mode: "Residential", interview: "Check", state: "awaited", now: [], last: L("May 2026", "June 2026", "January & April 2026 (JEE Main)", "July 2026", "August 2026") },
  "iim-sambalpur-bs-dsai": { fam: "JEE", mode: "Residential", interview: "Check", state: "awaited", now: [], last: L("May 2026", "June 2026", "January & April 2026 (JEE Main)", "July 2026", "August 2026") },
  "iim-kozhikode-bms": { fam: "Own Route", mode: "Online", interview: "Yes", state: "awaited", now: [], last: L("November 2025", "January 2026", "February 2026 (IIMK BMS Aptitude Test)", "March–April 2026", "April 2026") },
  "iim-jammu-ebba": { fam: "Own Route", mode: "Blended", interview: "Check", state: "awaited", now: [], last: L("", "14 August 2026", "Depends on Route", "", "") },
  "iim-sirmaur-bms-virtual": { fam: "Own Route", mode: "Online", interview: "Check", state: "awaited", now: [], last: L("March 2026", "June 2026", "Several Accepted Test Scores", "July 2026", "August 2026") },
  "iim-udaipur-bba": { fam: "Own Route", mode: "Online", interview: "No", state: "awaited", now: [], last: L("4 March 2026", "30 June 2026 (Late: 31 July 2026)", "No Entrance Test", "", "August 2026") },
};
export const FAMS: { f: Fam; t: string; d: string; site: string }[] = [
  { f: "IIMB Test", t: "IIM Bangalore Admissions Test", d: "IIM Bangalore's Own Test for Its Two BSc (Honours) Degrees. Test 60%, Interview 40%.", site: "https://ug.iimb.ac.in" },
  { f: "IPMAT Indore", t: "IPMAT (IIM Indore)", d: "One Test, Six Programmes: Each IIM Needs Its Own Application.", site: "https://iimidr.ac.in/programmes/academic-programmes/five-year-integrated-programme-in-management-ipm/ipm-admissions-details/" },
  { f: "IPMAT Rohtak", t: "IPMAT (IIM Rohtak)", d: "A Separate Test From IPMAT Indore: Registering for One Does Not Register You for the Other.", site: "https://www.iimrohtak.ac.in" },
  { f: "JIPMAT", t: "JIPMAT (NTA)", d: "Run by NTA for IIM Jammu & IIM Bodh Gaya. Neither Held Interviews Last Year.", site: "https://exams.nta.nic.in/jipmat/" },
  { f: "JEE", t: "JEE Main or JEE Advanced", d: "IIM Lucknow Asks for JEE Advanced; IIM Mumbai & IIM Sambalpur Use JEE Main. Apply to Each IIM Separately.", site: "https://jeemain.nta.nic.in" },
  { f: "Own Route", t: "Own Test, Several Scores or No Test", d: "Online & Blended Degrees With Their Own Rules: IIM Udaipur Needs No Test.", site: "" },
];
export const KEY_DATES: [string, string, string][] = [
  ["2nd & 3rd Weeks of January 2027", "IIM Bangalore BSc Interviews (Tentative)", "https://ug.iimb.ac.in"],
  ["3rd Week of February 2027", "IIM Bangalore BSc Offers & Waitlist (Tentative)", "https://ug.iimb.ac.in"],
  ["Saturday 24 April 2027", "IPMAT Indore Test, Afternoon (Used by Six IIM Programmes)", "https://iimidr.ac.in/programmes/academic-programmes/five-year-integrated-programme-in-management-ipm/ipm-admissions-details/"],
];
