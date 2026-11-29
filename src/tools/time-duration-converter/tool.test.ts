import { describe, it, expect } from 'vitest';
import { convertDuration, addSubtractDurations } from './tool';

describe('time-duration-converter logic', () => {
  it('converts hours to minutes, seconds, and days', () => {
    const res = convertDuration(2.5, 'hours');
    expect(res?.minutes).toBe(150);
    expect(res?.seconds).toBe(9000);
  });

  it('adds and subtracts HH:MM:SS durations', () => {
    const sum = addSubtractDurations(1, 45, 30, 0, 30, 45, 'add');
    expect(sum).toEqual({ sign: '', hours: 2, minutes: 16, seconds: 15, totalSeconds: 8175 });
  });
});
