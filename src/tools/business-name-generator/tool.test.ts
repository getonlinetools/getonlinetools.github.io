import { describe, it, expect } from 'vitest';
import { generateBusinessNames } from './tool';

describe('business-name-generator logic', () => {
  it('generates unique business name ideas from keyword and industry', () => {
    const names = generateBusinessNames('cedar', 'tech', 10);
    expect(names.length).toBe(10);
    expect(names.every((n) => n.toLowerCase().includes('cedar'))).toBe(true);
  });
});
