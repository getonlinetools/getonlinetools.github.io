import { describe, it, expect } from 'vitest';
import { parseEntries, pickRandomEntry } from './tool';

describe('wheel-of-names logic', () => {
  it('parses non-empty trimmed lines', () => {
    expect(parseEntries(' Alice \n\n Bob \n Charlie ')).toEqual(['Alice', 'Bob', 'Charlie']);
  });

  it('returns null for empty list and valid entry for non-empty list', () => {
    expect(pickRandomEntry([])).toBeNull();
    const res = pickRandomEntry(['Alice', 'Bob', 'Charlie']);
    expect(res).not.toBeNull();
    if (res) {
      expect(['Alice', 'Bob', 'Charlie']).toContain(res.entry);
    }
  });
});
