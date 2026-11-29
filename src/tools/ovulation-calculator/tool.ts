export type OvulationResult =
  | {
      ok: true;
      estimatedOvulationIso: string;
      fertileStartIso: string;
      fertileEndIso: string;
      nextPeriodIso: string;
      uncertaintyNote: string;
    }
  | { ok: false; error: string };

function parseIso(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const dt = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return Number.isNaN(dt.getTime()) ? null : dt;
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 86400000);
}

export function calculateOvulationWindow(lmpIso: string, cycleLength = 28): OvulationResult {
  const lmp = parseIso(lmpIso);
  if (!lmp) {
    return { ok: false, error: 'Enter a valid last period start date in YYYY-MM-DD format.' };
  }
  if (!Number.isInteger(cycleLength) || cycleLength < 21 || cycleLength > 45) {
    return { ok: false, error: 'Cycle length must be between 21 and 45 days.' };
  }

  const nextPeriod = addDays(lmp, cycleLength);
  // Typical luteal phase is ~14 days, ranging 12-16 days
  const estimatedOvulation = addDays(nextPeriod, -14);
  const fertileStart = addDays(estimatedOvulation, -5);
  const fertileEnd = addDays(estimatedOvulation, 1);

  return {
    ok: true,
    estimatedOvulationIso: estimatedOvulation.toISOString().slice(0, 10),
    fertileStartIso: fertileStart.toISOString().slice(0, 10),
    fertileEndIso: fertileEnd.toISOString().slice(0, 10),
    nextPeriodIso: nextPeriod.toISOString().slice(0, 10),
    uncertaintyNote: 'This is a calendar estimate assuming a 14-day luteal phase; actual ovulation can shift by several days each cycle.'
  };
}
