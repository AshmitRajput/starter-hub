import { describe, it, expect } from 'vitest';
import { realOrder, clampRealAmount, nextMonthlyDate, ordinal } from './practice';

const inst = { id: 'motors', name: 'Sample Motors Ltd', logo: 'SM', price: 400 };
describe('demo real orders', () => {
  it('rejects below ₹100', () => expect(() => realOrder([], inst, 99, 'once', 1)).toThrow());
  it('rejects above ₹5,000', () => expect(() => realOrder([], inst, 5001, 'once', 1)).toThrow());
  it('units are amount ÷ price', () => expect(realOrder([], inst, 500, 'once', 1)[0]!.units).toBe(1.25));
  it('prefill is clamped to ₹100–₹5,000', () => { expect(clampRealAmount(20)).toBe(100); expect(clampRealAmount(9000)).toBe(5000); });
  it('monthly keeps the chosen day and amount', () => { const h = realOrder([], inst, 300, 'monthly', 5)[0]!; expect(h.day).toBe(5); expect(h.monthlyAmount).toBe(300); });
  it('next date is this month if the day has not passed', () => expect(nextMonthlyDate(10, new Date(2026, 9, 7)).getMonth()).toBe(9));
  it('next date rolls to next month once passed', () => expect(nextMonthlyDate(5, new Date(2026, 9, 7)).getMonth()).toBe(10));
  it('ordinals', () => { expect(ordinal(1)).toBe('1st'); expect(ordinal(12)).toBe('12th'); expect(ordinal(22)).toBe('22nd'); });
});
