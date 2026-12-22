// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = { s: 1, cur: 'GBP' }; }
renderVals() {
const RATES = { GBP:[1,'£','en-GB'], INR:[122.7,'₹','en-IN'], AED:[4.6,'AED ','en-GB'], USD:[1.31,'$','en-US'], AUD:[1.96,'A$','en-AU'], SGD:[1.68,'S$','en-SG'] };
const REG = [['GBP','UK'],['INR','India'],['AED','UAE'],['USD','US'],['AUD','Australia'],['SGD','Singapore']];
const fmt = (gbp, cur) => { const r = RATES[cur]; const dec = (gbp % 1) && cur !== 'INR' ? 2 : 0; return r[1] + (gbp * r[0]).toLocaleString(r[2], { minimumFractionDigits: dec, maximumFractionDigits: dec }); };
const regions = REG.map(([c,l]) => ({ label: l, pick: () => this.setState({ cur: c }), style: (this.state.cur === c) ? 'border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:99px;padding:6px 12px;font:800 13px Figtree,sans-serif;cursor:pointer' : 'border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:99px;padding:6px 12px;font:700 13px Figtree,sans-serif;cursor:pointer' }));
const cur = this.state.cur;
const curNote = cur === 'GBP' ? 'Prices in GBP' : 'Approx. in Your Currency · Charged in GBP';
const p = { poly: fmt(1500,cur)+' a Year', ucp: fmt(950,cur), ucpOnly: fmt(950,cur), uep1: fmt(2000,cur), uep2: fmt(1500,cur)+' a Year' };
const S = [
 { label:'Exploring, With No Clear Direction Yet', title:'Polymaths', meta:'Ages 12+ · '+p.poly, cta:'About Polymaths' },
 { label:'Choosing Subjects or a Career Direction', title:'UCP · Ultimate Career Pathway', meta:'Ages 13+ · '+p.ucp+' · 12+ Weeks', cta:'About UCP' },
 { label:'Applying to University in the Next 1–2 Years', title:'UEP · Ultimate Education Pathway', meta:'Ages 15+ · From '+p.uep2, cta:'About UEP' }
];
const on = 'text-align:left;border:2px solid #1e174d;border-radius:12px;padding:12px 14px;font-size:15px;font-weight:800;background:#1e174d;color:#fff;font-family:inherit;cursor:pointer';
const off = 'text-align:left;border:2px solid #e2dff2;border-radius:12px;padding:12px 14px;font-size:15px;font-weight:700;background:#fff;color:#1e174d;font-family:inherit;cursor:pointer';
const stages = S.map((x,i) => ({ label:x.label, opt: i === this.state.s ? on : off, pick: () => this.setState({ s:i }) }));
return { stages, st: S[this.state.s], regions, curNote, p };
}
}
