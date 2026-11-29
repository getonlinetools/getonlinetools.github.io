import { describe, it, expect } from 'vitest';
import { calculateCompoundInterest } from './tool';

describe('compound-interest-calculator logic', () => {
  it('computes annual compounding with zero monthly deposits', () => {
    const res = calculateCompoundInterest(10000, 0, 5, 10, 1);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.endingBalance).toBeCloseTo(16288.95, 1);
      expect(res.totalContributions).toBe(10000);
    }
  });

  it('tracks monthly deposits over multiple years', () => {
    const res = calculateCompoundInterest(5000, 200, 7, 5, 12);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.totalContributions).toBe(17000);
      expect(res.endingBalance).toBeGreaterThan(17000);
      expect(res.rows.length).toBe(5);
    }
  });
});
