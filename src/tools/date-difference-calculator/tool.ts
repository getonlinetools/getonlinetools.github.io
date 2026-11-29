export type DateDiffResult =
  | {
      ok: true;
      totalDays: number;
      weeks: number;
      remainingDays: number;
      years: number;
      months: number;
      days: number;
    }
  | { ok: false; error: string };

function parseIso(iso: string): { y: number; m: number; d: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]) - 1;
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo || dt.getUTCDate() !== d) return null;
  return { y, m: mo, d };
}

function daysInMonth(year: number, monthZero: number): number {
  return new Date(Date.UTC(year, monthZero + 1, 0)).getUTCDate();
}

export function calculateDateDifference(
  startIso: string,
  endIso: string,
  includeEndDate: boolean
): DateDiffResult {
  const a = parseIso(startIso);
  const b = parseIso(endIso);
  if (!a || !b) {
    return { ok: false, error: 'Enter valid start and end dates in YYYY-MM-DD format.' };
  }

  let utcA = Date.UTC(a.y, a.m, a.d);
  let utcB = Date.UTC(b.y, b.m, b.d);
  let start = a;
  let end = b;
  if (utcA > utcB) {
    [utcA, utcB] = [utcB, utcA];
    [start, end] = [end, start];
  }

  const rawDays = Math.round((utcB - utcA) / 86400000);
  const totalDays = includeEndDate ? rawDays + 1 : rawDays;
  const weeks = Math.floor(totalDays / 7);
  const remainingDays = totalDays % 7;

  let years = end.y - start.y;
  let months = end.m - start.m;
  let days = end.d - start.d + (includeEndDate ? 1 : 0);

  if (days < 0) {
    months -= 1;
    const prevMonth = end.m === 0 ? 11 : end.m - 1;
    const prevYear = end.m === 0 ? end.y - 1 : end.y;
    days += daysInMonth(prevYear, prevMonth);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { ok: true, totalDays, weeks, remainingDays, years, months, days };
}
