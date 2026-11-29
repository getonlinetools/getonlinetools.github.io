export type DueDateResult =
  | {
      ok: true;
      dueDateIso: string;
      gestationalWeeks: number;
      gestationalDays: number;
      trimester: 1 | 2 | 3;
      endFirstTrimesterIso: string;
      endSecondTrimesterIso: string;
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

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function calculateDueDateFromLmp(
  lmpIso: string,
  cycleLength = 28,
  todayIso = new Date().toISOString().slice(0, 10)
): DueDateResult {
  const lmp = parseIso(lmpIso);
  const today = parseIso(todayIso);
  if (!lmp || !today) {
    return { ok: false, error: 'Enter a valid date in YYYY-MM-DD format.' };
  }
  if (!Number.isInteger(cycleLength) || cycleLength < 21 || cycleLength > 45) {
    return { ok: false, error: 'Average cycle length must be between 21 and 45 days.' };
  }

  // Naegele's rule: 280 days from LMP adjusted for (cycleLength - 28)
  const due = addDays(lmp, 280 + (cycleLength - 28));
  const elapsedDays = Math.max(0, Math.round((today.getTime() - lmp.getTime()) / 86400000) - (cycleLength - 28));
  const gestationalWeeks = Math.floor(elapsedDays / 7);
  const gestationalDays = elapsedDays % 7;
  const trimester: 1 | 2 | 3 = gestationalWeeks < 13 ? 1 : gestationalWeeks < 27 ? 2 : 3;

  return {
    ok: true,
    dueDateIso: toIso(due),
    gestationalWeeks,
    gestationalDays,
    trimester,
    endFirstTrimesterIso: toIso(addDays(lmp, 91 + (cycleLength - 28))),
    endSecondTrimesterIso: toIso(addDays(lmp, 189 + (cycleLength - 28)))
  };
}

export function calculateDueDateFromConception(conceptionIso: string, todayIso?: string): DueDateResult {
  const cDate = parseIso(conceptionIso);
  if (!cDate) return { ok: false, error: 'Enter a valid conception date in YYYY-MM-DD format.' };
  const equivalentLmp = addDays(cDate, -14);
  return calculateDueDateFromLmp(toIso(equivalentLmp), 28, todayIso);
}
