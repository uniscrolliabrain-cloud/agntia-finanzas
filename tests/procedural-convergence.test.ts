import {describe,it,expect} from 'vitest';
import {calculateCommercialMargin,prepareCashScenario} from '../packages/core/src/procedural.js';
const eur=(amount:string)=>({amount,currency:'EUR',scale:2});
describe('procedural finance',()=>{
 it('exact margin and explicit ratio',()=>{const r=calculateCommercialMargin(eur('100.10'),eur('60.10'));expect(r.margin.amount).toBe('40');expect(r.marginPercent).toBe('39.9600');});
 it('zero denominator and negative margin',()=>{expect(calculateCommercialMargin(eur('0'),eur('1')).marginPercent).toBeNull();expect(calculateCommercialMargin(eur('10'),eur('20')).margin.amount).toBe('-10');});
 it('rejects mixed currency and negative costs',()=>{expect(()=>calculateCommercialMargin(eur('10'),{...eur('2'),currency:'USD'})).toThrow();expect(()=>calculateCommercialMargin(eur('10'),eur('-2'))).toThrow();});
 it('cash scenario is not payment',()=>{const r=prepareCashScenario(eur('100'),[eur('20.01')],[eur('30.02')]);expect(r.closing.amount).toBe('89.99');expect(r.externalEffects).toBe(false);});
});
