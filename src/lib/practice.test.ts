import { describe,it,expect } from 'vitest';
import { DEFAULT_PIN,INITIAL_BALANCE,STARTER_DAYS_LEFT,SIP_AMOUNT,GROWW_MONEY_BALANCE,stocks,executeTrade,practiceInstruments,practiceOrder,skipPracticeWeek } from './practice';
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
