export type CountdownResult =
  | { ok: true; days: number; weeks: number; hours: number; isPast: boolean }
  | { ok: false; error: string };

export function calculateDaysUntil(targetIso: string, todayIso: string): CountdownResult {
  const tMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(targetIso.trim());
  const cMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(todayIso.trim());
  if (!tMatch || !cMatch) {
    return { ok: false, error: 'Enter a valid target date in YYYY-MM-DD format.' };
  }

  const targetUtc = Date.UTC(Number(tMatch[1]), Number(tMatch[2]) - 1, Number(tMatch[3]));
  const todayUtc = Date.UTC(Number(cMatch[1]), Number(cMatch[2]) - 1, Number(cMatch[3]));
  const diffDays = Math.round((targetUtc - todayUtc) / 86400000);
  const absDays = Math.abs(diffDays);

  return {
    ok: true,
    days: absDays,
    weeks: Number((absDays / 7).toFixed(1)),
    hours: absDays * 24,
    isPast: diffDays < 0
  };
}

export function nextOccurrenceIso(month: number, day: number, todayIso: string): string {
  const y = Number(todayIso.slice(0, 4));
  const candidate = `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return candidate >= todayIso
    ? candidate
    : `${y + 1}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
