// @ts-nocheck
// State logic copied unchanged from the approved design board.
import { DCLogic } from "@/lib/board";
export class Component extends DCLogic {
constructor(p){ super(p); this.state = { cur: 'GBP' };  if (typeof window !== 'undefined') fetch('/api/atlas/availability').then(r => r.json()).then(j => { const c = j && j.currency; if (c && ['GBP','INR','USD','AED','EUR'].includes(c)) this.setState({ cur: c }); }).catch(() => {}); }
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
const curNote = 'Charged in ' + ({ GBP:'Pounds', INR:'Rupees', USD:'US Dollars', AED:'Dirhams', EUR:'Euros' })[atlasCur(cur)];
const p = { one: atlasPrice(0,cur), full: atlasPrice(1,cur) };
return { regions, curNote, p };
}
}
