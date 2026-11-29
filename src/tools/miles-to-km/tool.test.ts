import { describe, it, expect } from 'vitest';
import { milesToKm, kmToMiles } from './tool';

describe('miles-to-km logic', () => {
  it('converts miles to km and back accurately', () => {
    expect(milesToKm(1)).toBe(1.609);
    expect(kmToMiles(10)).toBe(6.214);
  });
});
