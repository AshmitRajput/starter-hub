import { describe,it,expect } from 'vitest';
import { DEFAULT_PIN,INITIAL_BALANCE,STARTER_DAYS_LEFT,SIP_AMOUNT,GROWW_MONEY_BALANCE,stocks,executeTrade,practiceInstruments,practiceOrder,skipPracticeWeek,rebalanceSplit,monthlyInvestAmount } from './practice';
describe('Groww starter rules',()=>{
 it('uses the requested default PIN',()=>expect(DEFAULT_PIN).toBe('1234'));
 it('starts with small practice balance',()=>expect(INITIAL_BALANCE).toBe(1420));
 it('has eighteen days left',()=>expect(STARTER_DAYS_LEFT).toBe(18));
 it('graduates to a hundred rupee SIP',()=>expect(SIP_AMOUNT).toBe(100));
 it('starts Groww Money at ten thousand rupees',()=>expect(GROWW_MONEY_BALANCE).toBe(10000));
 it('accepts practice orders only from ₹100 to ₹5,000',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');expect(()=>practiceOrder(10000,[],instrument,99)).toThrow('Enter an amount from ₹100 to ₹5,000');expect(()=>practiceOrder(10000,[],instrument,5001)).toThrow('Enter an amount from ₹100 to ₹5,000');});
 it('deducts a practice order from Groww Money',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');expect(practiceOrder(10000,[],instrument,500).balance).toBe(9500);});
 it('repeats the same seeded weekly price move',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');const holding=practiceOrder(10000,[],instrument,500).holdings;expect(skipPracticeWeek(holding,0)).toEqual(skipPracticeWeek(holding,0));});
 it('deducts the exact practice purchase amount',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(executeTrade(1420,[],stock,1,'buy').balance).toBe(1148.58);});
 it('prevents overspending',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(()=>executeTrade(1420,[],stock,10,'buy')).toThrow('Not enough practice balance');});
 it('prevents selling unowned shares',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(()=>executeTrade(1420,[],stock,1,'sell')).toThrow('Not enough shares');});
});

describe('Guided journey calculations',()=>{
 it('keeps all three adjustable allocations at exactly 100%',()=>{for(const key of ['needs','wants','invest'] as const){for(const value of [0,10,20,50,90,100]){const split=rebalanceSplit({needs:50,wants:30,invest:20},key,value);expect(split[key]).toBe(value);expect(split.needs+split.wants+split.invest).toBe(100);expect(Math.min(split.needs,split.wants,split.invest)).toBeGreaterThanOrEqual(0);}}});
 it('uses the minimum ₹100 and exact ₹1200 annual total',()=>{expect(monthlyInvestAmount(500,10)).toBe(100);expect(monthlyInvestAmount(500,10)*12).toBe(1200);});
 it('uses the default variable 10 percent',()=>expect(monthlyInvestAmount(5000,10)).toBe(500));
 it('defines 1D change as the final daily move, not the entire week',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');const before=practiceOrder(10000,[],instrument,500).holdings;const after=skipPracticeWeek(before,0)[0];if(!after)throw new Error('Missing holding');expect(after.previousPrice).not.toBe(instrument.price);expect(Math.abs(after.currentPrice/after.previousPrice-1)).toBeLessThan(.013);});
 it('rejects practice purchases beyond available Groww Money',()=>{const instrument=practiceInstruments[0];if(!instrument)throw new Error('Missing instrument');expect(()=>practiceOrder(100,[],instrument,500)).toThrow('Not enough Groww Money');});
});
