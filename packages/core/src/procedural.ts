import Decimal from 'decimal.js';
import {moneySchema, type Money} from '@agntia-finanzas/contracts';
import {subtractMoney,addMoney,toDecimal} from './arithmetic.js';
const D=Decimal.clone({precision:80,rounding:Decimal.ROUND_HALF_EVEN});
function nonnegative(raw:unknown):Money {
 const m=moneySchema.parse(raw);
 if(toDecimal(m).lt(0))throw Error('NEGATIVE_MAGNITUDE');
 return m;
}
export function calculateCommercialMargin(revenueRaw:unknown,costRaw:unknown){
 const revenue=nonnegative(revenueRaw),cost=nonnegative(costRaw);
 const margin=subtractMoney(revenue,cost);
 return {revenue,cost,margin,marginPercent:toDecimal(revenue).isZero()?null:new D(margin.amount).div(revenue.amount).times(100).toFixed(4),ratioRounding:'half_even_4dp',definition:'revenue_minus_declared_cost',causal:false as const};
}
export function prepareCashScenario(openingRaw:unknown,inflowsRaw:readonly unknown[],outflowsRaw:readonly unknown[]){
 const opening=moneySchema.parse(openingRaw);
 const inflows=inflowsRaw.map(nonnegative),outflows=outflowsRaw.map(nonnegative);
 let closing=opening;
 for(const amount of inflows)closing=addMoney(closing,amount);
 for(const amount of outflows)closing=subtractMoney(closing,amount);
 return {opening,inflows,outflows,closing,kind:'scenario' as const,externalEffects:false as const};
}
