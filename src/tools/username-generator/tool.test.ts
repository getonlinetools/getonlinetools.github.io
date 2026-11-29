import { describe, it, expect } from 'vitest';
import { generateUsernames } from './tool';

describe('username-generator logic', () => {
  it('generates requested count of usernames using keyword and style', () => {
    const names = generateUsernames('Harsha', 'professional', 8);
    expect(names.length).toBe(8);
    expect(names.every((n) => n.includes('harsha'))).toBe(true);
  });
});
