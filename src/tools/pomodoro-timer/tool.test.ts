import { describe, it, expect } from 'vitest';
import { nextPhaseAfter, phaseDurationMs } from './tool';

describe('pomodoro-timer logic', () => {
  it('transitions to long break on every 4th completed focus session', () => {
    expect(nextPhaseAfter('focus', 0)).toEqual({ nextPhase: 'short_break', nextCompletedCount: 1 });
    expect(nextPhaseAfter('focus', 3)).toEqual({ nextPhase: 'long_break', nextCompletedCount: 4 });
    expect(nextPhaseAfter('short_break', 1)).toEqual({ nextPhase: 'focus', nextCompletedCount: 1 });
  });

  it('computes phase durations in milliseconds', () => {
    expect(phaseDurationMs('focus', 25, 5, 15)).toBe(1500000);
    expect(phaseDurationMs('short_break', 25, 5, 15)).toBe(300000);
  });
});
