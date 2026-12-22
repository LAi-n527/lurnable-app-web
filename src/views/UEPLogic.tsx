// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = { cur: 'GBP' }; }
renderVals() {
const RATES = { GBP:[1,'£','en-GB'], INR:[122.7,'₹','en-IN'], AED:[4.6,'AED ','en-GB'], USD:[1.31,'$','en-US'], AUD:[1.96,'A$','en-AU'], SGD:[1.68,'S$','en-SG'] };
const REG = [['GBP','UK'],['INR','India'],['AED','UAE'],['USD','US'],['AUD','Australia'],['SGD','Singapore']];
const fmt = (gbp, cur) => { const r = RATES[cur]; const dec = (gbp % 1) && cur !== 'INR' ? 2 : 0; return r[1] + (gbp * r[0]).toLocaleString(r[2], { minimumFractionDigits: dec, maximumFractionDigits: dec }); };
const regions = REG.map(([c,l]) => ({ label: l, pick: () => this.setState({ cur: c }), style: (this.state.cur === c) ? 'border:1.5px solid #1e174d;background:#1e174d;color:#fff;border-radius:99px;padding:6px 12px;font:800 13px Figtree,sans-serif;cursor:pointer' : 'border:1.5px solid #e2dff2;background:#fff;color:#1e174d;border-radius:99px;padding:6px 12px;font:700 13px Figtree,sans-serif;cursor:pointer' }));
const cur = this.state.cur;
const curNote = cur === 'GBP' ? 'Prices in GBP' : 'Approx. in Your Currency · Charged in GBP';
const p = { price: 'From '+fmt(1500,cur)+' a Year', uep1: fmt(2000,cur), uep2: fmt(1500,cur) };
return { regions, curNote, p };
}
}
