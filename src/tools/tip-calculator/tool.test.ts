import { describe, it, expect } from 'vitest';
import { calculateTip } from './tool';

describe('tip-calculator logic', () => {
  it('computes tip, total, and split per person', () => {
    const res = calculateTip(84.5, 18, 4, false);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.tipAmount).toBe(15.21);
      expect(res.totalBill).toBe(99.71);
      expect(res.perPerson).toBe(24.93);
    }
  });

  it('rounds total up to nearest whole unit when enabled', () => {
    const res = calculateTip(84.5, 18, 2, true);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.totalBill).toBe(100);
      expect(res.tipAmount).toBe(15.5);
    }
  });
});
