export interface TzCity {
  label: string;
  zone: string;
}

export const POPULAR_ZONES: TzCity[] = [
  { label: 'UTC (Coordinated Universal Time)', zone: 'UTC' },
  { label: 'New York (Eastern Time)', zone: 'America/New_York' },
  { label: 'Chicago (Central Time)', zone: 'America/Chicago' },
  { label: 'Los Angeles (Pacific Time)', zone: 'America/Los_Angeles' },
  { label: 'London (UK)', zone: 'Europe/London' },
  { label: 'Paris / Berlin (Central Europe)', zone: 'Europe/Berlin' },
  { label: 'Dubai (Gulf Standard Time)', zone: 'Asia/Dubai' },
  { label: 'Mumbai / Delhi (India Standard Time)', zone: 'Asia/Kolkata' },
  { label: 'Colombo (Sri Lanka)', zone: 'Asia/Colombo' },
  { label: 'Singapore', zone: 'Asia/Singapore' },
  { label: 'Tokyo (Japan)', zone: 'Asia/Tokyo' },
  { label: 'Sydney (Australia Eastern)', zone: 'Australia/Sydney' },
  { label: 'Auckland (New Zealand)', zone: 'Pacific/Auckland' }
];

function getOffsetMinutes(utcDate: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(utcDate);

  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value || 0);
  const hour = get('hour') === 24 ? 0 : get('hour');
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), hour, get('minute'), get('second'));
  return Math.round((asUtc - utcDate.getTime()) / 60000);
}

export type TzConvertResult =
  | {
      ok: true;
      targetFormatted: string;
      sourceOffsetHours: string;
      targetOffsetHours: string;
      diffHours: string;
    }
  | { ok: false; error: string };

function formatOffset(mins: number): string {
  const sign = mins >= 0 ? '+' : '-';
  const abs = Math.abs(mins);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, '0')}`;
}

export function convertTimeZone(
  localDateTimeIso: string,
  fromZone: string,
  toZone: string
): TzConvertResult {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(localDateTimeIso.trim());
  if (!m) {
    return { ok: false, error: 'Enter a valid date and time.' };
  }

  const naiveUtcMs = Date.UTC(
    Number(m[1]),
    Number(m[2]) - 1,
    Number(m[3]),
    Number(m[4]),
    Number(m[5])
  );

  try {
    const firstGuess = new Date(naiveUtcMs);
    const offset1 = getOffsetMinutes(firstGuess, fromZone);
    const adjusted = new Date(naiveUtcMs - offset1 * 60000);
    const offset2 = getOffsetMinutes(adjusted, fromZone);
    const exactUtc = new Date(naiveUtcMs - offset2 * 60000);

    const targetOffset = getOffsetMinutes(exactUtc, toZone);
    const diffMins = targetOffset - offset2;
    const diffSign = diffMins >= 0 ? '+' : '-';
    const absDiff = Math.abs(diffMins);
    const dh = Math.floor(absDiff / 60);
    const dm = absDiff % 60;

    const targetFormatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: toZone,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(exactUtc);

    return {
      ok: true,
      targetFormatted,
      sourceOffsetHours: formatOffset(offset2),
      targetOffsetHours: formatOffset(targetOffset),
      diffHours: dm === 0 ? `${diffSign}${dh}h` : `${diffSign}${dh}h ${dm}m`
    };
  } catch {
    return { ok: false, error: 'Selected time zone is not supported by this browser.' };
  }
}
