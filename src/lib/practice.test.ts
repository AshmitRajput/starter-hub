import { describe,it,expect } from 'vitest';
import { DEFAULT_PIN,INITIAL_BALANCE,STARTER_DAYS_LEFT,SIP_AMOUNT,stocks,executeTrade } from './practice';
describe('Groww starter rules',()=>{
 it('uses the requested default PIN',()=>expect(DEFAULT_PIN).toBe('1234'));
 it('starts with small practice balance',()=>expect(INITIAL_BALANCE).toBe(1420));
 it('has eighteen days left',()=>expect(STARTER_DAYS_LEFT).toBe(18));
 it('graduates to a hundred rupee SIP',()=>expect(SIP_AMOUNT).toBe(100));
 it('deducts the exact practice purchase amount',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(executeTrade(1420,[],stock,1,'buy').balance).toBe(1148.58);});
 it('prevents overspending',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(()=>executeTrade(1420,[],stock,10,'buy')).toThrow('Not enough practice balance');});
 it('prevents selling unowned shares',()=>{const stock=stocks[0];if(!stock)throw new Error('Missing stock');expect(()=>executeTrade(1420,[],stock,1,'sell')).toThrow('Not enough shares');});
});
