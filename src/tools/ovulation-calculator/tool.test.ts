import { describe, it, expect } from 'vitest';
import { calculateOvulationWindow } from './tool';

describe('ovulation-calculator logic', () => {
  it('estimates fertile window as a range and includes uncertainty note', () => {
    const res = calculateOvulationWindow('2026-11-01', 28);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.estimatedOvulationIso).toBe('2026-11-15');
      expect(res.fertileStartIso).toBe('2026-11-10');
      expect(res.fertileEndIso).toBe('2026-11-16');
      expect(res.nextPeriodIso).toBe('2026-11-29');
      expect(res.uncertaintyNote.length).toBeGreaterThan(20);
    }
  });
});
