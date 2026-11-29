import { describe, it, expect } from 'vitest';
import { calculateDateDifference } from './tool';

describe('date-difference-calculator logic', () => {
  it('counts days between dates with and without end date', () => {
    const excl = calculateDateDifference('2026-01-01', '2026-01-11', false);
    const incl = calculateDateDifference('2026-01-01', '2026-01-11', true);
    expect(excl.ok && excl.totalDays).toBe(10);
    expect(incl.ok && incl.totalDays).toBe(11);
  });

  it('handles leap year February', () => {
    const res = calculateDateDifference('2024-02-28', '2024-03-01', false);
    expect(res.ok && res.totalDays).toBe(2);
  });
});
