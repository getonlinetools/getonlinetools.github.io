import { describe, it, expect } from 'vitest';
import { formatDurationMs, parseTimerInputs } from './tool';

describe('online-timer logic', () => {
  it('formats durations under and over one hour', () => {
    expect(formatDurationMs(65000)).toBe('01:05');
    expect(formatDurationMs(3661000)).toBe('01:01:01');
    expect(formatDurationMs(12340, true)).toBe('00:12.3');
  });

  it('clamps negative durations to zero', () => {
    expect(formatDurationMs(-500)).toBe('00:00');
  });

  it('parses hours, minutes, and seconds to milliseconds', () => {
    expect(parseTimerInputs(1, 5, 30)).toBe(3930000);
  });
});
