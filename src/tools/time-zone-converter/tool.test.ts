import { describe, it, expect } from 'vitest';
import { convertTimeZone } from './tool';

describe('time-zone-converter logic', () => {
  it('handles winter standard time between New York and London (5h diff)', () => {
    const res = convertTimeZone('2026-01-15T12:00', 'America/New_York', 'Europe/London');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.diffHours).toBe('+5h');
      expect(res.targetFormatted).toContain('17:00');
    }
  });

  it('handles spring-forward gap when US enters DST before UK', () => {
    // March 15 2026: US is on EDT (UTC-4), London is still on GMT (UTC+0) -> +4h diff
    const res = convertTimeZone('2026-03-15T12:00', 'America/New_York', 'Europe/London');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.diffHours).toBe('+4h');
      expect(res.targetFormatted).toContain('16:00');
    }
  });

  it('handles fall-back period cleanly', () => {
    // Oct 28 2026: UK is back on GMT (UTC+0), US is still EDT (UTC-4) -> +4h diff
    const res = convertTimeZone('2026-10-28T10:00', 'America/New_York', 'Europe/London');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.diffHours).toBe('+4h');
    }
  });
});
