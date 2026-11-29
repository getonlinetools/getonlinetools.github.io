import { describe, it, expect } from 'vitest';
import { calculateDiscount } from './tool';

describe('discount-calculator logic', () => {
  it('applies stacked discounts sequentially rather than adding them', () => {
    const res = calculateDiscount(120, 25, 10, 0);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.priceAfterFirst).toBe(90);
      expect(res.priceAfterSecond).toBe(81);
      expect(res.totalSaved).toBe(39);
    }
  });

  it('adds sales tax after discounts', () => {
    const res = calculateDiscount(100, 20, 0, 8.5);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.taxAmount).toBe(6.8);
      expect(res.finalPrice).toBe(86.8);
    }
  });
});
