import { describe, it, expect } from 'vitest';
import { normalizeRotation } from './tool';

describe('rotate-pdf rotation logic', () => {
  it('wraps rotations cleanly within 0..270 degrees', () => {
    expect(normalizeRotation(0, 90)).toBe(90);
    expect(normalizeRotation(270, 90)).toBe(0);
    expect(normalizeRotation(0, -90)).toBe(270);
  });
});
