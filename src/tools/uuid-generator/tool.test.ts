import { describe, it, expect } from 'vitest';
import { generateUuidList } from './tool';

describe('uuid-generator logic', () => {
  it('generates valid v4 UUIDs', () => {
    const list = generateUuidList(5, false);
    expect(list.length).toBe(5);
    const v4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
    for (const id of list) {
      expect(v4Regex.test(id)).toBe(true);
    }
  });
});
