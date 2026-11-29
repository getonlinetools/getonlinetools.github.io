import { describe, it, expect } from 'vitest';
import { calculateTax } from './tool';

describe('tax-calculator logic', () => {
  it('adds 18% GST to net price', () => {
    const res = calculateTax(1500, 18, 'add');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.tax).toBe(270);
      expect(res.gross).toBe(1770);
    }
  });

  it('strips 20% VAT from gross price', () => {
    const res = calculateTax(120, 20, 'remove');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.net).toBe(100);
      expect(res.tax).toBe(20);
    }
  });
});
