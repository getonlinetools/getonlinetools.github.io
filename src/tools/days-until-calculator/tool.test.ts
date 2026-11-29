import { describe, it, expect } from 'vitest';
import { calculateDaysUntil, nextOccurrenceIso } from './tool';

describe('days-until-calculator logic', () => {
  it('computes days, weeks, and hours until a future date', () => {
    const res = calculateDaysUntil('2026-12-25', '2026-11-29');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.days).toBe(26);
      expect(res.hours).toBe(624);
      expect(res.isPast).toBe(false);
    }
  });

  it('picks next occurrence for annual presets', () => {
    expect(nextOccurrenceIso(12, 25, '2026-11-29')).toBe('2026-12-25');
    expect(nextOccurrenceIso(1, 1, '2026-11-29')).toBe('2027-01-01');
  });
});
