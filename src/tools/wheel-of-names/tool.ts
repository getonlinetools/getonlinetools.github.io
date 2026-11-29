import { randomIntBelow } from '../password-generator/tool';

export function parseEntries(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function pickRandomEntry(entries: string[]): { index: number; entry: string } | null {
  if (entries.length === 0) return null;
  const index = randomIntBelow(entries.length);
  return { index, entry: entries[index] };
}
