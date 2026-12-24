// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = { s: 1, sample: false, cur: 'GBP' };  if (typeof window !== 'undefined') fetch('/api/atlas/availability').then(r => r.json()).then(j => { const c = j && j.currency; if (c && ['GBP','INR','USD','AED','EUR'].includes(c)) this.setState({ cur: c }); }).catch(() => {}); }
renderVals() {
const RATES = { GBP:[1,'£','en-GB'], INR:[122.7,'₹','en-IN'], AED:[4.6,'AED ','en-GB'], USD:[1.31,'$','en-US'], EUR:[1.19,'€','en-IE'], AUD:[1.96,'A$','en-AU'], SGD:[1.68,'S$','en-SG'] };
const FIXED = { GBP:[49,99], INR:[5000,10000], USD:[49,99], AED:[199,399], EUR:[49,99] };
const SYM = { GBP:['£','en-GB'], INR:['₹','en-IN'], USD:['$','en-US'], AED:['AED ','en-GB'], EUR:['€','en-IE'] };
const atlasCur = (c) => FIXED[c] ? c : 'USD';
const atlasPrice = (i, c) => { const k = atlasCur(c); return SYM[k][0] + FIXED[k][i].toLocaleString(SYM[k][1]); };
const REG = [['GBP','UK'],['INR','India'],['AED','UAE'],['USD','US'],['EUR','Europe'],['AUD','Australia'],['SGD','Singapore']];
const fmt = (gbp, cur) => { const r = RATES[cur]; const dec = (gbp % 1) && cur !== 'INR' ? 2 : 0; return r[1] + (gbp * r[0]).toLocaleString(r[2], { minimumFractionDigits: dec, maximumFractionDigits: dec }); };
const regions = REG.map(([c,l]) => ({ label: l, pick: () => this.setState({ cur: c }), style: (this.state.cur === c) ? 'border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:99px;padding:6px 12px;font:800 13px Figtree,sans-serif;cursor:pointer' : 'border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:99px;padding:6px 12px;font:700 13px Figtree,sans-serif;cursor:pointer' }));
const cur = this.state.cur;
const curNote = cur === 'GBP' ? 'Prices in GBP' : 'Atlas Prices Are What You Pay · Programme Prices Approx., Charged in GBP';
const p = { one: atlasPrice(0,cur), full: atlasPrice(1,cur), poly: fmt(1500,cur), ucp: fmt(950,cur), uep1: fmt(2000,cur), uep2: fmt(1500,cur) };
const S = [
 { label:'Exploring, With No Clear Direction Yet', title:'Polymaths', why:'Let Them Try Real Problems Across Subjects &amp; Industries, &amp; Build Skills, Before Choosing Anything.'.replace(/&amp;/g,'&'), tags:['Ages 12+',p.poly+' a Year'], cta:'About Polymaths', cta2:'Book a Free Consultation' },
 { label:'Choosing Subjects or a Career Direction', title:'Career Assessment + UCP', why:'Start With a Career Assessment to See Which Fields Suit Them, Then Narrow It Down With an Advisor in UCP.', tags:['Ages 13+','From '+p.one,'UCP '+p.ucp], cta:'Explore Career Assessments', cta2:'About UCP' },
 { label:'Applying to University in the Next 1–2 Years', title:'UEP', why:'A Signature Project, a Stronger Profile & Applications That Sound Like Them, With an Advisor Alongside.', tags:['Ages 15+','From '+p.uep2+' a Year'], cta:'About UEP', cta2:'Book a Free Consultation' },
 { label:'Not Sure: We\'d Like to Talk It Through', title:'A Free Consultation', why:'Tell Us Where Your Child Is Now. We\'ll Tell You Honestly What Fits, Including When That\'s a Free Tool.', tags:['Free','Online'], cta:'Book a Free Consultation', cta2:'WhatsApp Us' }
];
const on = 'text-align:left;border:2px solid #1e174d;border-radius:12px;padding:14px 16px;font-size:16px;font-weight:800;background:#1e174d;color:#fff;font-family:inherit;cursor:pointer';
const off = 'text-align:left;border:2px solid #e2dff2;border-radius:12px;padding:14px 16px;font-size:16px;font-weight:700;background:#fff;color:#1e174d;font-family:inherit;cursor:pointer';
const stages = S.map((x,i) => ({ label:x.label, opt: i === this.state.s ? on : off, pick: () => this.setState({ s:i }) }));
return { stages, regions, curNote, p, st: S[this.state.s], sampleOpen: this.state.sample, toggleSample: () => this.setState({ sample: !this.state.sample }) };
}
}
