import { describe, it, expect } from 'vitest';
import { calculateDueDateFromLmp, calculateDueDateFromConception } from './tool';

describe('due-date-calculator logic', () => {
  it('applies Naegele 280-day rule and cycle length adjustment', () => {
    const std = calculateDueDateFromLmp('2026-01-01', 28, '2026-04-01');
    expect(std.ok).toBe(true);
    if (std.ok) expect(std.dueDateIso).toBe('2026-10-08');

    const longCycle = calculateDueDateFromLmp('2026-01-01', 32, '2026-04-01');
    expect(longCycle.ok).toBe(true);
    if (longCycle.ok) expect(longCycle.dueDateIso).toBe('2026-10-12');
  });

  it('calculates 266 days from conception date', () => {
    const res = calculateDueDateFromConception('2026-01-15', '2026-04-01');
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.dueDateIso).toBe('2026-10-08');
  });
});
