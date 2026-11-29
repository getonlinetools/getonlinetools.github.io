import { describe, it, expect } from 'vitest';
import { calculateBreakEven } from './tool';

describe('break-even-calculator logic', () => {
  it('computes break-even units and revenue', () => {
    const res = calculateBreakEven(15000, 50, 20);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.contributionMargin).toBe(30);
      expect(res.breakEvenUnits).toBe(500);
      expect(res.breakEvenRevenue).toBe(25000);
    }
  });

  it('rejects price <= variable cost', () => {
    expect(calculateBreakEven(5000, 20, 25).ok).toBe(false);
  });
});
