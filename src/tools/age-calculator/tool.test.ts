import { describe, it, expect } from 'vitest';
import { calculateAge } from './tool';

describe('age-calculator logic', () => {
  it('calculates exact age across month boundaries', () => {
    const res = calculateAge('1996-05-14', '2026-11-29');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.years).toBe(30);
      expect(res.months).toBe(6);
      expect(res.days).toBe(15);
    }
  });

  it('handles Feb 29 leap-day birthdates cleanly', () => {
    const res = calculateAge('2000-02-29', '2025-02-28');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.years).toBe(24);
      expect(res.months).toBe(11);
      expect(res.days).toBe(30);
    }
  });

  it('rejects future birthdates', () => {
    expect(calculateAge('2030-01-01', '2026-11-29').ok).toBe(false);
  });
});
