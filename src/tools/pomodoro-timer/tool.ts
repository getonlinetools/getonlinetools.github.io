export type PomodoroPhase = 'focus' | 'short_break' | 'long_break';

export function nextPhaseAfter(
  current: PomodoroPhase,
  completedFocusSessions: number
): { nextPhase: PomodoroPhase; nextCompletedCount: number } {
  if (current === 'focus') {
    const nextCount = completedFocusSessions + 1;
    return {
      nextPhase: nextCount % 4 === 0 ? 'long_break' : 'short_break',
      nextCompletedCount: nextCount
    };
  }
  return { nextPhase: 'focus', nextCompletedCount: completedFocusSessions };
}

export function phaseDurationMs(
  phase: PomodoroPhase,
  focusMin: number,
  shortMin: number,
  longMin: number
): number {
  const safe = (n: number, fallback: number) =>
    Number.isFinite(n) && n >= 1 && n <= 120 ? Math.floor(n) : fallback;
  if (phase === 'focus') return safe(focusMin, 25) * 60000;
  if (phase === 'short_break') return safe(shortMin, 5) * 60000;
  return safe(longMin, 15) * 60000;
}
