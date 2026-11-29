export type DurationUnit = 'seconds' | 'minutes' | 'hours' | 'days';

const TO_SECONDS: Record<DurationUnit, number> = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86400
};

export function convertDuration(value: number, from: DurationUnit): Record<DurationUnit, number> | null {
  if (!Number.isFinite(value)) return null;
  const sec = value * TO_SECONDS[from];
  return {
    seconds: Number(sec.toFixed(4)),
    minutes: Number((sec / 60).toFixed(4)),
    hours: Number((sec / 3600).toFixed(4)),
    days: Number((sec / 86400).toFixed(4))
  };
}

export function addSubtractDurations(
  h1: number,
  m1: number,
  s1: number,
  h2: number,
  m2: number,
  s2: number,
  op: 'add' | 'sub'
): { sign: string; hours: number; minutes: number; seconds: number; totalSeconds: number } {
  const sec1 = (h1 || 0) * 3600 + (m1 || 0) * 60 + (s1 || 0);
  const sec2 = (h2 || 0) * 3600 + (m2 || 0) * 60 + (s2 || 0);
  const totalSeconds = op === 'add' ? sec1 + sec2 : sec1 - sec2;
  const abs = Math.abs(Math.round(totalSeconds));
  return {
    sign: totalSeconds < 0 ? '-' : '',
    hours: Math.floor(abs / 3600),
    minutes: Math.floor((abs % 3600) / 60),
    seconds: abs % 60,
    totalSeconds
  };
}
