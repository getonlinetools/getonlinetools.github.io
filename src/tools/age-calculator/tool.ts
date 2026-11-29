export type AgeResult =
  | {
      ok: true;
      years: number;
      months: number;
      days: number;
      totalDays: number;
      daysUntilNextBirthday: number;
    }
  | { ok: false; error: string };

function daysInMonth(year: number, monthZeroIndexed: number): number {
  return new Date(Date.UTC(year, monthZeroIndexed + 1, 0)).getUTCDate();
}

function parseIsoDate(iso: string): { y: number; m: number; d: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]) - 1;
  const d = Number(match[3]);
  const test = new Date(Date.UTC(y, m, d));
  if (test.getUTCFullYear() !== y || test.getUTCMonth() !== m || test.getUTCDate() !== d) {
    return null;
  }
  return { y, m, d };
}

export function calculateAge(dobIso: string, targetIso: string): AgeResult {
  const dob = parseIsoDate(dobIso);
  const target = parseIsoDate(targetIso);

  if (!dob) {
    return { ok: false, error: 'Enter a valid date of birth in YYYY-MM-DD format.' };
  }
  if (!target) {
    return { ok: false, error: 'Enter a valid target date in YYYY-MM-DD format.' };
  }

  const dobUtc = Date.UTC(dob.y, dob.m, dob.d);
  const targetUtc = Date.UTC(target.y, target.m, target.d);
  if (dobUtc > targetUtc) {
    return { ok: false, error: 'Date of birth cannot be after the target date.' };
  }

  let years = target.y - dob.y;
  let months = target.m - dob.m;
  let days = target.d - dob.d;

  if (days < 0) {
    months -= 1;
    const prevMonth = target.m === 0 ? 11 : target.m - 1;
    const prevMonthYear = target.m === 0 ? target.y - 1 : target.y;
    days += daysInMonth(prevMonthYear, prevMonth);
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.round((targetUtc - dobUtc) / 86400000);

  let nextBdayYear = target.y;
  const bdayDayThisYear = Math.min(dob.d, daysInMonth(nextBdayYear, dob.m));
  let nextBdayUtc = Date.UTC(nextBdayYear, dob.m, bdayDayThisYear);
  if (nextBdayUtc <= targetUtc) {
    nextBdayYear += 1;
    const bdayDayNextYear = Math.min(dob.d, daysInMonth(nextBdayYear, dob.m));
    nextBdayUtc = Date.UTC(nextBdayYear, dob.m, bdayDayNextYear);
  }

  const daysUntilNextBirthday = Math.round((nextBdayUtc - targetUtc) / 86400000);

  return {
    ok: true,
    years,
    months,
    days,
    totalDays,
    daysUntilNextBirthday
  };
}
