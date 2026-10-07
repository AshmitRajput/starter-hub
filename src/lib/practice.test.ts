import { describe,it,expect } from 'vitest';
import { DEFAULT_PIN,INITIAL_BALANCE,STARTER_DAYS_LEFT,SIP_AMOUNT,GROWW_MONEY_BALANCE,stocks,executeTrade,practiceInstruments,practiceOrder,initialMarket,tickMarket,PRICE_TICK_MS,starterProgress,rebalanceSplit,monthlyInvestAmount } from './practice';
describe('Groww starter rules',()=>{
 it('uses the requested default PIN',()=>expect(DEFAULT_PIN).toBe('1234'));
 it('starts with small practice balance',()=>expect(INITIAL_BALANCE).toBe(1420));
 it('has eighteen days left',()=>expect(STARTER_DAYS_LEFT).toBe(18));
 it('graduates to a hundred rupee SIP',()=>expect(SIP_AMOUNT).toBe(100));
 it('starts Groww Money at ten thousand rupees',()=>expect(GROWW_MONEY_BALANCE).toBe(10000));
 it('accepts practice orders only from ₹100 to ₹5,000',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');expect(()=>practiceOrder(10000,[],instrument,99)).toThrow('Enter an amount from ₹100 to ₹5,000');expect(()=>practiceOrder(10000,[],instrument,5001)).toThrow('Enter an amount from ₹100 to ₹5,000');});
 it('deducts a practice order from Groww Money',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');expect(practiceOrder(10000,[],instrument,500).balance).toBe(9500);});
 it('deducts the exact practice purchase amount',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(executeTrade(1420,[],stock,1,'buy').balance).toBe(1148.58);});
 it('prevents overspending',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(()=>executeTrade(1420,[],stock,10,'buy')).toThrow('Not enough practice balance');});
 it('prevents selling unowned shares',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(()=>executeTrade(1420,[],stock,1,'sell')).toThrow('Not enough shares');});
});

describe('Guided journey calculations',()=>{
 it('keeps all three adjustable allocations at exactly 100%',()=>{for(const key of ['needs','wants','invest'] as const){for(const value of [0,10,20,50,90,100]){const split=rebalanceSplit({needs:50,wants:30,invest:20},key,value);expect(split[key]).toBe(value);expect(split.needs+split.wants+split.invest).toBe(100);expect(Math.min(split.needs,split.wants,split.invest)).toBeGreaterThanOrEqual(0);}}});
 it('uses the minimum ₹100 and exact ₹1200 annual total',()=>{expect(monthlyInvestAmount(500,10)).toBe(100);expect(monthlyInvestAmount(500,10)*12).toBe(1200);});
 it('uses the default variable 10 percent',()=>expect(monthlyInvestAmount(5000,10)).toBe(500));
 it('rejects practice purchases beyond available Groww Money',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');expect(()=>practiceOrder(100,[],instrument,500)).toThrow('Not enough Groww Money');});
});

describe('automatic sample market and optional Starter',()=>{
 it('ticks every 3 seconds',()=>expect(PRICE_TICK_MS).toBe(3000));
 it('moves each price by 0.05 to 0.3 percent per tick with both directions',()=>{const before=initialMarket(),after=tickMarket(before,0);const moves=Object.keys(before).map(id=>{const a=after[id],b=before[id];if(!a||!b)throw new Error('Missing quote');return a.price/b.price-1;});for(const move of moves){expect(Math.abs(move)).toBeGreaterThanOrEqual(.0005-1e-12);expect(Math.abs(move)).toBeLessThanOrEqual(.003+1e-12);}expect(moves.some(m=>m>0)).toBe(true);expect(moves.some(m=>m<0)).toBe(true);});
 it('replays seeded ticks exactly',()=>expect(tickMarket(initialMarket(),7)).toEqual(tickMarket(initialMarket(),7)));
 it('retains the session baseline for 1D changes',()=>{const before=initialMarket();expect(tickMarket(before,2)['motors']?.previousPrice).toBe(before['motors']?.previousPrice);});
 it('only completes portfolio check after a purchase and visit',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');expect(starterProgress(true,[],true,[])).toEqual([true,false,false,false]);const holdings=practiceOrder(10000,[],instrument,100).holdings;expect(starterProgress(true,holdings,false,[])).toEqual([true,true,false,false]);expect(starterProgress(true,holdings,true,[])).toEqual([true,true,true,false]);});
});
