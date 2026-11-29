import { describe, it, expect } from 'vitest';
import { calculateMortgage } from './tool';

describe('mortgage-calculator logic', () => {
  it('computes P&I plus monthly tax and insurance escrow', () => {
    const res = calculateMortgage(350000, 70000, 6.5, 30, 3600, 1440);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.loanAmount).toBe(280000);
      expect(res.principalAndInterest).toBe(1769.79);
      expect(res.monthlyTax).toBe(300);
      expect(res.monthlyInsurance).toBe(120);
      expect(res.totalMonthly).toBe(2189.79);
    }
  });

  it('rejects down payment equal to or above home price', () => {
    expect(calculateMortgage(200000, 200000, 6, 30).ok).toBe(false);
  });
});
