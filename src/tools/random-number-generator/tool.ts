import { randomIntBelow } from '../password-generator/tool';

export type RandomResult =
  | { ok: true; numbers: number[] }
  | { ok: false; error: string };

export function generateRandomNumbers(
  min: number,
  max: number,
  count: number,
  unique: boolean
): RandomResult {
  if (!Number.isInteger(min) || !Number.isInteger(max)) {
    return { ok: false, error: 'Minimum and maximum must be whole integers.' };
  }
  if (min > max) {
    return { ok: false, error: 'Minimum cannot be greater than maximum.' };
  }
  if (!Number.isInteger(count) || count < 1 || count > 1000) {
    return { ok: false, error: 'Count must be a whole number between 1 and 1,000.' };
  }

  const span = max - min + 1;
  if (unique && count > span) {
    return {
      ok: false,
      error: `Cannot pick ${count} unique numbers from a range of ${span} values (${min} to ${max}).`
    };
  }

  if (!unique) {
    const numbers: number[] = [];
    for (let i = 0; i < count; i++) {
      numbers.push(min + randomIntBelow(span));
    }
    return { ok: true, numbers };
  }

  const chosen = new Set<number>();
  while (chosen.size < count) {
    chosen.add(min + randomIntBelow(span));
  }
  return { ok: true, numbers: Array.from(chosen) };
}
