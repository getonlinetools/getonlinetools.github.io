import { describe, it, expect } from 'vitest';
import { calculateMonthlyDepositForGoal } from './tool';

describe('savings-goal-calculator logic', () => {
  it('computes monthly deposit with 0% interest', () => {
    const res = calculateMonthlyDepositForGoal(12000, 0, 0, 1);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.monthlyDepositNeeded).toBe(1000);
    }
  });

  it('accounts for compounding on starting balance', () => {
    const res = calculateMonthlyDepositForGoal(50000, 10000, 6, 5);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.monthlyDepositNeeded).toBeGreaterThan(500);
      expect(res.monthlyDepositNeeded).toBeLessThan(600);
    }
  });
});
